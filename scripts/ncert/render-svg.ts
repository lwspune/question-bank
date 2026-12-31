/** Draw one SVG figure to a white-backed PNG about 1100 px wide. */
import { mkdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import sharp from "sharp";

export async function renderSvg(file: string, outDir: string): Promise<string> {
  mkdirSync(outDir, { recursive: true });
  const svg = readFileSync(file, "utf8");
  // A figure is our own drawing. An embedded or linked picture would be the book's.
  if (/<image\b|<foreignObject\b|\bhref=/i.test(svg)) throw new Error(`${file}: embedded or linked content is not allowed`);
  const w = Number(/viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+)/.exec(svg)?.[1]);
  if (!w) throw new Error(`${file}: no viewBox`);
  const out = join(outDir, basename(file).replace(/\.svg$/, ".png"));
  await sharp(Buffer.from(svg), { density: Math.min(400, (72 * 1100) / w) })
    .flatten({ background: "#ffffff" })
    .png()
    .toFile(out);
  return out;
}
