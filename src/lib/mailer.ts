import net from "node:net";
import tls from "node:tls";

export const DEFAULT_CONTACT_RECIPIENT = "info@democratischzaanstad.nl";

export interface ContactMailPayload {
  naam: string;
  email: string;
  onderwerp: string;
  bericht: string;
}

export interface MailResult {
  delivered: boolean;
  provider: "resend" | "smtp" | "preview";
  recipient: string;
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlBody(payload: ContactMailPayload): string {
  const safeNaam = escapeHtml(payload.naam);
  const safeEmail = escapeHtml(payload.email);
  const safeOnderwerp = escapeHtml(payload.onderwerp);
  const safeBericht = escapeHtml(payload.bericht).replace(/\r?\n/g, "<br />");

  return `<!DOCTYPE html>
<html lang="nl">
  <body style="font-family: Arial, sans-serif; color: #1A2420; line-height: 1.6; margin: 0; padding: 24px; background: #F6F3EE;">
    <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; padding: 28px; border: 1px solid rgba(0,0,0,0.08);">
      <h2 style="margin: 0 0 16px; color: #174734;">Nieuw bericht via het contactformulier</h2>
      <p style="margin: 0 0 8px;"><strong>Naam:</strong> ${safeNaam}</p>
      <p style="margin: 0 0 8px;"><strong>E-mailadres:</strong> <a href="mailto:${safeEmail}" style="color: #174734;">${safeEmail}</a></p>
      <p style="margin: 0 0 16px;"><strong>Onderwerp:</strong> ${safeOnderwerp}</p>
      <div style="padding: 16px; background: #FAF8F5; border-left: 4px solid #FE5000; border-radius: 8px;">
        ${safeBericht}
      </div>
    </div>
  </body>
</html>`;
}

function buildTextBody(payload: ContactMailPayload): string {
  return [
    "Nieuw bericht via het contactformulier van Democratisch Zaanstad",
    "---------------------------------------------------------------",
    `Naam: ${payload.naam}`,
    `E-mailadres: ${payload.email}`,
    `Onderwerp: ${payload.onderwerp}`,
    "",
    "Bericht:",
    payload.bericht,
  ].join("\n");
}

function encodeBase64Lines(input: string): string {
  const b64 = Buffer.from(input, "utf8").toString("base64");
  return b64.match(/.{1,76}/g)?.join("\r\n") ?? "";
}

function encodeMimeWord(value: string): string {
  const clean = sanitizeHeader(value);
  if (/^[\x20-\x7E]*$/.test(clean)) return clean;
  return `=?UTF-8?B?${Buffer.from(clean, "utf8").toString("base64")}?=`;
}

async function sendViaResend(
  payload: ContactMailPayload,
  recipient: string
): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY!;
  const from =
    process.env.MAIL_FROM ||
    `Website Democratisch Zaanstad <${recipient}>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [recipient],
      reply_to: sanitizeHeader(payload.email),
      subject: `[Contactformulier] ${sanitizeHeader(payload.onderwerp)}`,
      text: buildTextBody(payload),
      html: buildHtmlBody(payload),
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`Resend fout (${res.status}): ${errText}`);
  }

  return { delivered: true, provider: "resend", recipient };
}

function sendViaSmtp(
  payload: ContactMailPayload,
  recipient: string
): Promise<MailResult> {
  const host = process.env.SMTP_HOST!;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER || "";
  const pass = process.env.SMTP_PASS || "";
  const secure =
    process.env.SMTP_SECURE === "true" || port === 465;
  const fromEmail = sanitizeHeader(
    process.env.MAIL_FROM_EMAIL || user || recipient
  );
  const fromHeader =
    process.env.MAIL_FROM ||
    `Website Democratisch Zaanstad <${fromEmail}>`;

  const boundary = `----=_DZ_${Date.now().toString(36)}`;
  const rawMessage = [
    `From: ${sanitizeHeader(fromHeader)}`,
    `To: ${recipient}`,
    `Reply-To: ${sanitizeHeader(payload.email)}`,
    `Subject: ${encodeMimeWord(`[Contactformulier] ${payload.onderwerp}`)}`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encodeBase64Lines(buildTextBody(payload)),
    "",
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encodeBase64Lines(buildHtmlBody(payload)),
    "",
    `--${boundary}--`,
    "",
  ]
    .join("\r\n")
    .replace(/^\./gm, "..");

  return new Promise((resolve, reject) => {
    let socket: net.Socket | tls.TLSSocket = secure
      ? tls.connect({ host, port, servername: host })
      : net.connect({ host, port });

    socket.setTimeout(15000);
    let buffer = "";
    let pendingResolve: ((line: string) => void) | null = null;
    let pendingReject: ((err: Error) => void) | null = null;

    const cleanup = () => {
      socket.removeAllListeners();
      socket.destroy();
    };

    const attachListeners = (sock: net.Socket | tls.TLSSocket) => {
      sock.on("data", (chunk: Buffer) => {
        buffer += chunk.toString("utf8");
        const lines = buffer.split("\r\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (line.length >= 4 && line[3] === " ") {
            const fn = pendingResolve;
            pendingResolve = null;
            pendingReject = null;
            fn?.(line);
          }
        }
      });
      sock.on("error", (err) => {
        const fn = pendingReject;
        pendingResolve = null;
        pendingReject = null;
        cleanup();
        fn?.(err);
      });
      sock.on("timeout", () => {
        const err = new Error("SMTP-verbinding time-out.");
        const fn = pendingReject;
        pendingResolve = null;
        pendingReject = null;
        cleanup();
        fn?.(err);
      });
    };

    const readResponse = () =>
      new Promise<string>((res, rej) => {
        pendingResolve = res;
        pendingReject = rej;
      });

    const sendCmd = async (cmd: string, expectPrefix: string) => {
      const p = readResponse();
      socket.write(`${cmd}\r\n`);
      const resp = await p;
      if (!resp.startsWith(expectPrefix)) {
        throw new Error(`SMTP weigerde commando: ${resp}`);
      }
      return resp;
    };

    attachListeners(socket);

    (async () => {
      const greeting = await readResponse();
      if (!greeting.startsWith("220")) {
        throw new Error(`Onverwachte SMTP-begroeting: ${greeting}`);
      }

      await sendCmd("EHLO democratischzaanstad.nl", "250");

      if (!secure) {
        const starttls = await sendCmd("STARTTLS", "220");
        if (starttls.startsWith("220")) {
          socket.removeAllListeners();
          const upgraded = tls.connect({
            socket,
            servername: host,
          });
          socket = upgraded;
          socket.setTimeout(15000);
          attachListeners(socket);
          await new Promise<void>((res, rej) => {
            upgraded.once("secureConnect", () => res());
            upgraded.once("error", rej);
          });
          await sendCmd("EHLO democratischzaanstad.nl", "250");
        }
      }

      if (user && pass) {
        await sendCmd("AUTH LOGIN", "334");
        await sendCmd(Buffer.from(user, "utf8").toString("base64"), "334");
        await sendCmd(Buffer.from(pass, "utf8").toString("base64"), "235");
      }

      await sendCmd(`MAIL FROM:<${fromEmail}>`, "250");
      await sendCmd(`RCPT TO:<${recipient}>`, "250");
      await sendCmd("DATA", "354");
      const dataRespPromise = readResponse();
      socket.write(`${rawMessage}\r\n.\r\n`);
      const dataResp = await dataRespPromise;
      if (!dataResp.startsWith("250")) {
        throw new Error(`SMTP kon bericht niet afleveren: ${dataResp}`);
      }

      socket.write("QUIT\r\n");
      cleanup();
      resolve({ delivered: true, provider: "smtp", recipient });
    })().catch((err) => {
      cleanup();
      reject(err);
    });
  });
}

export async function sendContactEmail(
  payload: ContactMailPayload
): Promise<MailResult> {
  const recipient = sanitizeHeader(
    process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_RECIPIENT
  );

  if (process.env.RESEND_API_KEY) {
    return sendViaResend(payload, recipient);
  }

  if (process.env.SMTP_HOST) {
    return sendViaSmtp(payload, recipient);
  }

  // Geen e-mailserver geconfigureerd in deze preview-omgeving: log gestructureerd voor controle
  console.info("[Contactformulier — preview-modus]", {
    to: recipient,
    replyTo: payload.email,
    naam: payload.naam,
    onderwerp: payload.onderwerp,
  });

  return {
    delivered: false,
    provider: "preview",
    recipient,
  };
}
