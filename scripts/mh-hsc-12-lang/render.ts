/**
 * Render a paper's pages to out/<id>/p-NN.png for reading. A born-digital PDF is
 * rasterised (PyMuPDF, 3x); a folder of page images (an AglaSem re-host) is
 * copied page for page, its file order kept.
 *
 *   npx tsx scripts/mh-hsc-12-lang/render.ts <paperId>
 *
 * PNGs are gitignored; the transcription JSON in data/ is the source of truth.
 */
import { mkdirSync, writeFileSync, rmSync, readdirSync, statSync, copyFileSync } from "node:fs";
import { join, extname } from "node:path";
import { spawnSync } from "node:child_process";
import { OUT, requirePaper } from "./config";

function main() {
  const paper = requirePaper(process.argv[2]);
  const dir = join(OUT, paper.id);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });

  if (statSync(paper.pdf).isDirectory()) {
    const pages = readdirSync(paper.pdf).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
    pages.forEach((f, i) => copyFileSync(join(paper.pdf, f), join(dir, `p-${String(i).padStart(2, "0")}${extname(f).toLowerCase()}`)));
    console.log(`copied ${pages.length} page images → out/${paper.id}/`);
    return;
  }

  const py = `
import fitz, sys
d = fitz.open(sys.argv[1])
for p in range(len(d)):
    d[p].get_pixmap(matrix=fitz.Matrix(3, 3)).save(sys.argv[2] + "/p-" + str(p).zfill(2) + ".png")
print("rendered", len(d), "pages")
`;
  const pyFile = join(OUT, `_render_${paper.id}.py`);
  writeFileSync(pyFile, py);
  const res = spawnSync("python", [pyFile, paper.pdf, dir], { encoding: "utf8" });
  rmSync(pyFile, { force: true });
  if (res.status !== 0) throw new Error(`render failed: ${res.stderr}`);
  console.log(`${res.stdout.trim()} → out/${paper.id}/`);
}

main();
