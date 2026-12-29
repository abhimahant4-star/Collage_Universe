// Makes small WebP copies of every photo in /public for src/lib/imageLoader.ts.
// The photos of the About page are kept at a higher quality.
// Photos that have not changed are skipped, so this normally takes a moment.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// Keep in step with deviceSizes + imageSizes in next.config.ts
const WIDTHS = [96, 256, 384, 640, 828, 1200, 1920];
const PUBLIC = path.join(import.meta.dirname, "..", "public");
const OUT = path.join(PUBLIC, "img");
const LIST = path.join(OUT, "sources.json");

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (p === OUT) return [];
    return e.isDirectory() ? walk(p) : /\.(webp|png|jpe?g)$/i.test(e.name) ? [p] : [];
  });

const done = existsSync(LIST) ? JSON.parse(readFileSync(LIST, "utf8")) : {};
const now = {};
let made = 0;
for (const file of walk(PUBLIC)) {
  const rel = path.relative(PUBLIC, file).replaceAll("\\", "/");
  const data = readFileSync(file);
  now[rel] = createHash("sha1").update(data).digest("hex");
  const target = (w) => path.join(OUT, `${rel.replace(/\.\w+$/, "")}-${w}.webp`);
  if (done[rel] === now[rel] && WIDTHS.every((w) => existsSync(target(w)))) continue;
  const { default: sharp } = await import("sharp");
  mkdirSync(path.dirname(target(0)), { recursive: true });
  for (const w of WIDTHS) {
    await sharp(data).resize({ width: w, withoutEnlargement: true }).webp({ quality: /^(leaders|about)\//.test(rel) ? 88 : 78, effort: 5 }).toFile(target(w));
    made++;
  }
}
mkdirSync(OUT, { recursive: true });
const list = JSON.stringify(now, null, 2) + "\n";
if (!existsSync(LIST) || readFileSync(LIST, "utf8").replace(/\r\n/g, "\n") !== list) writeFileSync(LIST, list);
console.log(made ? `Image sizes: ${made} files made` : "Image sizes: up to date");
