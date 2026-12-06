#!/usr/bin/env node
/**
 * Zet de 5 originele hoge-resolutie Zaanstad hero-foto's (Pexels) om naar
 * haarscherpe 2560px WebP-bestanden in public/images/hero/ (en ververst
 * public/images/hero-zaanstad.jpg voor Open Graph / social previews).
 *
 * Gebruik op je Mac:
 *   node scripts/optimize-hero-images.mjs
 *   node scripts/optimize-hero-images.mjs ~/Downloads
 *   node scripts/optimize-hero-images.mjs ~/Desktop/hero-fotos
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

let sharp;
try {
  sharp = require("sharp");
} catch {
  console.error(
    "Fout: het pakket 'sharp' werd niet gevonden. Draai eerst eenmalig 'npm install' in deze map."
  );
  process.exit(1);
}

const SLIDES = [
  {
    id: "39482115",
    label: "1. Zaanse gevels aan de Zaan (Devansh Shah)",
    outFile: "hero-zaanstad-1.webp",
    alsoUpdateOgJpg: true,
  },
  {
    id: "19348223",
    label: "2. Zaanse ophaalbrug met weerspiegeling (Dick Scholten)",
    outFile: "hero-zaanstad-2.webp",
  },
  {
    id: "40236454",
    label: "3. Zaanse huisjes & molens onder wolkenlucht (Adriaan Westra)",
    outFile: "hero-zaanstad-3.webp",
  },
  {
    id: "8290869",
    label: "4. Ochtendlicht over bruggetje & molen (Daniel Nouri)",
    outFile: "hero-zaanstad-4.webp",
  },
  {
    id: "17184650",
    label: "5. Luchtfoto van de Zaan en Zaanse huizen (LP Barreto)",
    outFile: "hero-zaanstad-5.webp",
  },
];

const MAX_WIDTH = 2560;
const WEBP_QUALITY = 86;
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".tif", ".tiff"]);

const cliDir = process.argv[2] ? path.resolve(process.argv[2]) : null;
const homeDir = os.homedir();
const searchDirs = [
  ...(cliDir ? [cliDir] : []),
  path.join(homeDir, "Downloads"),
  path.join(homeDir, "Desktop"),
  path.join(homeDir, "Pictures"),
  homeDir,
].filter((d, i, arr) => arr.indexOf(d) === i && fs.existsSync(d));

function collectFiles(dir, depth = 0) {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const found = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && depth < 1 && !entry.name.startsWith(".")) {
      found.push(...collectFiles(fullPath, depth + 1));
      continue;
    }
    if (!entry.isFile() && !entry.isSymbolicLink()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXTS.has(ext)) continue;
    try {
      const stat = fs.statSync(fullPath);
      if (stat.isFile()) found.push({ name: entry.name, fullPath, size: stat.size });
    } catch {
      // Negeer verbroken symlinks
    }
  }
  return found;
}

const allDiscoveredFiles = searchDirs.flatMap((d) => collectFiles(d, 0));

function findBestFileForId(id) {
  const candidates = allDiscoveredFiles.filter((f) => f.name.includes(id));
  // Kies bij meerdere kopieën altijd het grootste bestand (hoogste resolutie)
  candidates.sort((a, b) => b.size - a.size);
  return candidates[0]?.fullPath || null;
}

const outDir = path.resolve(process.cwd(), "public/images/hero");
fs.mkdirSync(outDir, { recursive: true });

console.log("=== Democratisch Zaanstad — Hero-foto's optimaliseren (max 2560px WebP) ===");
console.log("Zoekmappen:", searchDirs.join(", "));
console.log("");

let okCount = 0;
let missingCount = 0;
let lowResCount = 0;

for (const slide of SLIDES) {
  const sourcePath = findBestFileForId(slide.id);
  if (!sourcePath) {
    console.log(`[NIET GEVONDEN] ${slide.label} (gezocht op ID: ${slide.id})`);
    missingCount++;
    continue;
  }

  const meta = await sharp(sourcePath).metadata();
  const srcW = meta.width || 0;
  const srcH = meta.height || 0;

  const targetPath = path.join(outDir, slide.outFile);
  const info = await sharp(sourcePath)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
    .webp({ quality: WEBP_QUALITY, effort: 6, smartSubsample: true })
    .toFile(targetPath);

  const kb = (info.size / 1024).toFixed(0);
  const warn = srcW < 1800 ? "  <-- LET OP: bronfoto is < 1800px breed (download bij voorkeur 'Origineel' of 'Groot' van Pexels)" : "";
  if (srcW < 1800) lowResCount++;

  console.log(
    `[OK] ${slide.outFile}: ${srcW}x${srcH} -> ${info.width}x${info.height} (${kb} KB) uit ${path.basename(sourcePath)}${warn}`
  );

  if (slide.alsoUpdateOgJpg) {
    const ogPath = path.resolve(process.cwd(), "public/images/hero-zaanstad.jpg");
    await sharp(sourcePath)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true, kernel: sharp.kernel.lanczos3 })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(ogPath);
    console.log(`     + Open Graph voorvertoning bijgewerkt: public/images/hero-zaanstad.jpg`);
  }

  okCount++;
}

console.log("");
console.log(`Klaar: ${okCount}/${SLIDES.length} hero-foto's verwerkt.`);
if (missingCount > 0) {
  console.log(
    `Let op: ${missingCount} foto('s) niet gevonden. Zet de originele Pexels-bestanden in je Downloads-map of geef de map mee:\n  node scripts/optimize-hero-images.mjs /pad/naar/jouw/map`
  );
}
if (lowResCount > 0) {
  console.log(
    `Tip: ${lowResCount} bronfoto('s) waren kleiner dan 1800px breed. Voor messcherpe Retina-weergave op desktop kies je op Pexels bij downloaden voor 'Origineel' of 'Groot'.`
  );
}
