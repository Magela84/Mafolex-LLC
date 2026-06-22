// One-off image optimizer for the gallery photos.
// Resizes to max 1280px wide and re-encodes as quality-80 JPEG in place.
// Run:  node scripts/optimize-images.mjs
import sharp from "sharp";
import { readdir, stat, rename, unlink } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("public/images/gallery");
const MAX_W = 1280;
const QUALITY = 80;

const files = (await readdir(dir)).filter((f) => /^old-\d+\.jpg$/i.test(f));
let before = 0, after = 0;

for (const f of files) {
  const src = path.join(dir, f);
  const tmp = path.join(dir, `tmp-${f}`);
  const orig = (await stat(src)).size;
  await sharp(src)
    .resize({ width: MAX_W, withoutEnlargement: true })
    .rotate() // respect EXIF orientation
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toFile(tmp);
  await unlink(src);
  await rename(tmp, src);
  const opt = (await stat(src)).size;
  before += orig; after += opt;
}

const mb = (n) => (n / 1024 / 1024).toFixed(1);
console.log(`Optimized ${files.length} images: ${mb(before)} MB -> ${mb(after)} MB`);
