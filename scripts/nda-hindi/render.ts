/**
 * Render a paper's Hindi pages (and, with --english, the facing English page
 * after each) to PNG for reading. Output goes outside the repo.
 *
 *   npx tsx scripts/nda-hindi/render.ts <sittingId> <maths|gat> <outDir> [--english]
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { requirePaper, requireSitting } from "./lib";

function main() {
  const [sittingId, paperArg, outDir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  if (!outDir) throw new Error("usage: tsx scripts/nda-hindi/render.ts <sittingId> <maths|gat> <outDir> [--english]");
  const sitting = requireSitting(sittingId);
  const paper = requirePaper(paperArg);
  const { pdf, hindiPages } = sitting.papers[paper];
  const pages = process.argv.includes("--english") ? hindiPages.flatMap((p) => [p, p + 1]) : hindiPages;
  const dir = join(outDir, `${sitting.id}-${paper}`);
  mkdirSync(dir, { recursive: true });
  const py = `
import fitz, sys
pdf, outdir = sys.argv[1], sys.argv[2]
d = fitz.open(pdf)
for i in [int(x) for x in sys.argv[3:]]:
    d[i].get_pixmap(matrix=fitz.Matrix(2.2, 2.2)).save(f"{outdir}/p{i:02d}.png")
print(f"rendered {len(sys.argv) - 3} of {d.page_count} pages to {outdir}")
`;
  const res = spawnSync("python", ["-c", py, pdf, dir, ...pages.map(String)], { encoding: "utf8", stdio: "inherit" });
  if (res.status !== 0) process.exit(res.status ?? 1);
}

main();
