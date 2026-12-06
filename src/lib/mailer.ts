import net from "node:net";
import tls from "node:tls";
import type { Locale } from "@/i18n/config";

export const DEFAULT_CONTACT_RECIPIENT = "info@democratischzaanstad.nl";

export interface ContactMailPayload {
  naam: string;
  email: string;
  onderwerp: string;
  bericht: string;
  locale?: Locale;
}

export interface UserConfirmationPayload {
  to: string;
  naam: string;
  locale: Locale;
  kind: "contact" | "word-lid";
  onderwerp?: string;
  referentie?: string;
  betaalmethode?: "ideal" | "incasso";
}

export interface MailResult {
  delivered: boolean;
  provider: "resend" | "smtp" | "preview";
  recipient: string;
}

interface RawEmailOptions {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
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
  const taalLabel = payload.locale === "en" ? "Engels (/en)" : "Nederlands";

  return `<!DOCTYPE html>
<html lang="nl">
  <body style="font-family: Arial, sans-serif; color: #1A2420; line-height: 1.6; margin: 0; padding: 24px; background: #F6F3EE;">
    <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; padding: 28px; border: 1px solid rgba(0,0,0,0.08);">
      <h2 style="margin: 0 0 16px; color: #174734;">Nieuw bericht via het contactformulier</h2>
      <p style="margin: 0 0 8px;"><strong>Naam:</strong> ${safeNaam}</p>
      <p style="margin: 0 0 8px;"><strong>E-mailadres:</strong> <a href="mailto:${safeEmail}" style="color: #174734;">${safeEmail}</a></p>
      <p style="margin: 0 0 8px;"><strong>Onderwerp:</strong> ${safeOnderwerp}</p>
      <p style="margin: 0 0 16px;"><strong>Ingediend via taalversie:</strong> ${taalLabel}</p>
      <div style="padding: 16px; background: #FAF8F5; border-left: 4px solid #FE5000; border-radius: 8px;">
        ${safeBericht}
      </div>
    </div>
  </body>
</html>`;
}

function buildTextBody(payload: ContactMailPayload): string {
  const taalLabel = payload.locale === "en" ? "Engels (/en)" : "Nederlands";
  return [
    "Nieuw bericht via het contactformulier van Democratisch Zaanstad",
    "---------------------------------------------------------------",
    `Naam: ${payload.naam}`,
    `E-mailadres: ${payload.email}`,
    `Onderwerp: ${payload.onderwerp}`,
    `Taalversie website: ${taalLabel}`,
    "",
    "Bericht:",
    payload.bericht,
  ].join("\n");
}

function buildConfirmationEmail(payload: UserConfirmationPayload): {
  subject: string;
  text: string;
  html: string;
} {
  const safeNaam = escapeHtml(payload.naam);
  const safeRef = payload.referentie ? escapeHtml(payload.referentie) : "";
  const safeOnderwerp = payload.onderwerp ? escapeHtml(payload.onderwerp) : "";

  if (payload.locale === "en") {
    if (payload.kind === "word-lid") {
      const paymentLine =
        payload.betaalmethode === "incasso"
          ? "You selected SEPA direct debit. ClubCollect will process your mandate and send a confirmation by email."
          : "You selected payment via iDEAL. You will shortly receive a secure ClubCollect payment link by email.";
      const subject = "Confirmation of your membership application — Democratisch Zaanstad";
      const text = [
        `Dear ${payload.naam},`,
        "",
        "Thank you for applying for membership of Democratisch Zaanstad (€ 30.00 per calendar year).",
        paymentLine,
        payload.referentie ? `Registration reference: ${payload.referentie}` : "",
        "",
        "If you have any questions about your membership, feel free to reply to info@democratischzaanstad.nl.",
        "",
        "Kind regards,",
        "Party Board & Council Group",
        "Democratisch Zaanstad — Simply Common Sense",
      ]
        .filter((line) => line !== undefined)
        .join("\n");

      const html = `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: Arial, sans-serif; color: #1A2420; line-height: 1.6; margin: 0; padding: 24px; background: #F6F3EE;">
    <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; padding: 28px; border: 1px solid rgba(0,0,0,0.08);">
      <h2 style="margin: 0 0 16px; color: #174734;">Welcome to Democratisch Zaanstad</h2>
      <p style="margin: 0 0 12px;">Dear ${safeNaam},</p>
      <p style="margin: 0 0 12px;">Thank you for applying for membership of Democratisch Zaanstad (€ 30.00 per calendar year).</p>
      <p style="margin: 0 0 12px;">${escapeHtml(paymentLine)}</p>
      ${safeRef ? `<p style="margin: 0 0 16px;"><strong>Registration reference:</strong> ${safeRef}</p>` : ""}
      <p style="margin: 0 0 16px;">If you have any questions about your membership, please contact <a href="mailto:info@democratischzaanstad.nl" style="color: #174734;">info@democratischzaanstad.nl</a>.</p>
      <p style="margin: 0; color: #55615C; font-size: 14px;">Kind regards,<br /><strong style="color: #174734;">Democratisch Zaanstad</strong> — Simply Common Sense</p>
    </div>
  </body>
</html>`;
      return { subject, text, html };
    }

    const subject = "We received your message — Democratisch Zaanstad";
    const text = [
      `Dear ${payload.naam},`,
      "",
      "Thank you for contacting Democratisch Zaanstad.",
      payload.onderwerp ? `Subject: ${payload.onderwerp}` : "",
      "",
      "We have received your message and will reply personally as soon as possible — within two working days at the latest.",
      "",
      "Kind regards,",
      "Council Group & Party Board",
      "Democratisch Zaanstad — Simply Common Sense",
    ]
      .filter((line) => line !== undefined)
      .join("\n");

    const html = `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: Arial, sans-serif; color: #1A2420; line-height: 1.6; margin: 0; padding: 24px; background: #F6F3EE;">
    <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; padding: 28px; border: 1px solid rgba(0,0,0,0.08);">
      <h2 style="margin: 0 0 16px; color: #174734;">Thank you for your message</h2>
      <p style="margin: 0 0 12px;">Dear ${safeNaam},</p>
      <p style="margin: 0 0 12px;">We have received your message to Democratisch Zaanstad.</p>
      ${safeOnderwerp ? `<p style="margin: 0 0 12px;"><strong>Subject:</strong> ${safeOnderwerp}</p>` : ""}
      <p style="margin: 0 0 16px;">We will get back to you personally as soon as possible — within two working days at the latest.</p>
      <p style="margin: 0; color: #55615C; font-size: 14px;">Kind regards,<br /><strong style="color: #174734;">Democratisch Zaanstad</strong> — Simply Common Sense</p>
    </div>
  </body>
</html>`;
    return { subject, text, html };
  }

  // Nederlands
  if (payload.kind === "word-lid") {
    const paymentLine =
      payload.betaalmethode === "incasso"
        ? "Je hebt gekozen voor automatische incasso (SEPA). ClubCollect verwerkt je machtiging en stuurt een bevestiging per e-mail."
        : "Je hebt gekozen voor betaling via iDEAL. Je ontvangt binnenkort het veilige ClubCollect-betaalverzoek per e-mail.";
    const subject = "Bevestiging van je lidmaatschapsaanvraag — Democratisch Zaanstad";
    const text = [
      `Beste ${payload.naam},`,
      "",
      "Bedankt voor je aanmelding als lid van Democratisch Zaanstad (€ 30,00 per kalenderjaar).",
      paymentLine,
      payload.referentie ? `Aanmeldreferentie: ${payload.referentie}` : "",
      "",
      "Heb je vragen over je lidmaatschap? Mail gerust naar info@democratischzaanstad.nl.",
      "",
      "Met vriendelijke groet,",
      "Bestuur & Fractie",
      "Democratisch Zaanstad — Gewoon Gezond Verstand",
    ]
      .filter((line) => line !== undefined)
      .join("\n");

    const html = `<!DOCTYPE html>
<html lang="nl">
  <body style="font-family: Arial, sans-serif; color: #1A2420; line-height: 1.6; margin: 0; padding: 24px; background: #F6F3EE;">
    <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; padding: 28px; border: 1px solid rgba(0,0,0,0.08);">
      <h2 style="margin: 0 0 16px; color: #174734;">Welkom bij Democratisch Zaanstad</h2>
      <p style="margin: 0 0 12px;">Beste ${safeNaam},</p>
      <p style="margin: 0 0 12px;">Bedankt voor je aanmelding als lid van Democratisch Zaanstad (€ 30,00 per kalenderjaar).</p>
      <p style="margin: 0 0 12px;">${escapeHtml(paymentLine)}</p>
      ${safeRef ? `<p style="margin: 0 0 16px;"><strong>Aanmeldreferentie:</strong> ${safeRef}</p>` : ""}
      <p style="margin: 0 0 16px;">Heb je vragen over je lidmaatschap? Neem gerust contact op via <a href="mailto:info@democratischzaanstad.nl" style="color: #174734;">info@democratischzaanstad.nl</a>.</p>
      <p style="margin: 0; color: #55615C; font-size: 14px;">Met vriendelijke groet,<br /><strong style="color: #174734;">Democratisch Zaanstad</strong> — Gewoon Gezond Verstand</p>
    </div>
  </body>
</html>`;
    return { subject, text, html };
  }

  const subject = "We hebben je bericht ontvangen — Democratisch Zaanstad";
  const text = [
    `Beste ${payload.naam},`,
    "",
    "Bedankt voor je bericht aan Democratisch Zaanstad.",
    payload.onderwerp ? `Onderwerp: ${payload.onderwerp}` : "",
    "",
    "Wij hebben je bericht goed ontvangen en nemen zo spoedig mogelijk — uiterlijk binnen twee werkdagen — persoonlijk contact met je op.",
    "",
    "Met vriendelijke groet,",
    "Fractie & Bestuur",
    "Democratisch Zaanstad — Gewoon Gezond Verstand",
  ]
    .filter((line) => line !== undefined)
    .join("\n");

  const html = `<!DOCTYPE html>
<html lang="nl">
  <body style="font-family: Arial, sans-serif; color: #1A2420; line-height: 1.6; margin: 0; padding: 24px; background: #F6F3EE;">
    <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; padding: 28px; border: 1px solid rgba(0,0,0,0.08);">
      <h2 style="margin: 0 0 16px; color: #174734;">Bedankt voor je bericht</h2>
      <p style="margin: 0 0 12px;">Beste ${safeNaam},</p>
      <p style="margin: 0 0 12px;">Wij hebben je bericht aan Democratisch Zaanstad goed ontvangen.</p>
      ${safeOnderwerp ? `<p style="margin: 0 0 12px;"><strong>Onderwerp:</strong> ${safeOnderwerp}</p>` : ""}
      <p style="margin: 0 0 16px;">We nemen zo spoedig mogelijk — uiterlijk binnen twee werkdagen — persoonlijk contact met je op.</p>
      <p style="margin: 0; color: #55615C; font-size: 14px;">Met vriendelijke groet,<br /><strong style="color: #174734;">Democratisch Zaanstad</strong> — Gewoon Gezond Verstand</p>
    </div>
  </body>
</html>`;
  return { subject, text, html };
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

async function sendRawViaResend(options: RawEmailOptions): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY!;
  const defaultSender = sanitizeHeader(
    process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_RECIPIENT
  );
  const from =
    process.env.MAIL_FROM || `Website Democratisch Zaanstad <${defaultSender}>`;

  const body: Record<string, unknown> = {
    from,
    to: [sanitizeHeader(options.to)],
    subject: sanitizeHeader(options.subject),
    text: options.text,
    html: options.html,
  };
  if (options.replyTo) {
    body.reply_to = sanitizeHeader(options.replyTo);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`Resend fout (${res.status}): ${errText}`);
  }

  return { delivered: true, provider: "resend", recipient: options.to };
}

function sendRawViaSmtp(options: RawEmailOptions): Promise<MailResult> {
  const host = process.env.SMTP_HOST!;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER || "";
  const pass = process.env.SMTP_PASS || "";
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const recipient = sanitizeHeader(options.to);
  const fromEmail = sanitizeHeader(
    process.env.MAIL_FROM_EMAIL ||
      user ||
      process.env.CONTACT_TO_EMAIL ||
      DEFAULT_CONTACT_RECIPIENT
  );
  const fromHeader =
    process.env.MAIL_FROM || `Website Democratisch Zaanstad <${fromEmail}>`;

  const boundary = `----=_DZ_${Date.now().toString(36)}`;
  const headers = [
    `From: ${sanitizeHeader(fromHeader)}`,
    `To: ${recipient}`,
    options.replyTo ? `Reply-To: ${sanitizeHeader(options.replyTo)}` : "",
    `Subject: ${encodeMimeWord(options.subject)}`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ].filter(Boolean);

  const rawMessage = [
    ...headers,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encodeBase64Lines(options.text),
    "",
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encodeBase64Lines(options.html),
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

async function deliverEmail(options: RawEmailOptions): Promise<MailResult> {
  if (process.env.RESEND_API_KEY) {
    return sendRawViaResend(options);
  }
  if (process.env.SMTP_HOST) {
    return sendRawViaSmtp(options);
  }
  return {
    delivered: false,
    provider: "preview",
    recipient: options.to,
  };
}

export async function sendContactEmail(
  payload: ContactMailPayload
): Promise<MailResult> {
  const recipient = sanitizeHeader(
    process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_RECIPIENT
  );

  const result = await deliverEmail({
    to: recipient,
    replyTo: payload.email,
    subject: `[Contactformulier] ${payload.onderwerp}`,
    text: buildTextBody(payload),
    html: buildHtmlBody(payload),
  });

  if (result.provider === "preview") {
    console.info("[Contactformulier — preview-modus]", {
      to: recipient,
      replyTo: payload.email,
      naam: payload.naam,
      onderwerp: payload.onderwerp,
      locale: payload.locale ?? "nl",
    });
  }

  return result;
}

export async function sendUserConfirmationEmail(
  payload: UserConfirmationPayload
): Promise<MailResult> {
  const replyTo = sanitizeHeader(
    process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_RECIPIENT
  );
  const { subject, text, html } = buildConfirmationEmail(payload);

  const result = await deliverEmail({
    to: sanitizeHeader(payload.to),
    replyTo,
    subject,
    text,
    html,
  });

  if (result.provider === "preview") {
    console.info("[Bevestigingsmail bezoeker — preview-modus]", {
      to: payload.to,
      locale: payload.locale,
      kind: payload.kind,
      subject,
    });
  }

  return result;
}
