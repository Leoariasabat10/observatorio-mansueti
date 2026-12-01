// Prebuild: 480 and 640 px wide versions of every poster in public/afiches/, used by <Afiche> on phones
// (static export serves images unoptimized, so the responsive sizes are files). Skips up-to-date files.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public/afiches");
const anchos = [480, 640];
for (const f of fs.readdirSync(dir)) {
  if (!/\.(webp|jpe?g|png)$/i.test(f) || /-(480|640)\.webp$/.test(f)) continue;
  const src = path.join(dir, f);
  for (const w of anchos) {
    const out = path.join(dir, f.replace(/\.(webp|jpe?g|png)$/i, `-${w}.webp`));
    if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;
    await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    console.log("afiches:", path.basename(out));
  }
}
