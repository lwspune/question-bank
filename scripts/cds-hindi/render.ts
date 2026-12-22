/**
 * Render pages of a CDS booklet to PNG for reading. Output goes outside the repo.
 *
 *   npx tsx scripts/cds-hindi/render.ts <sittingId> <maths|gk> <outDir> --pages=5-23 [--english] [--scale=2.2]
 *   npx tsx scripts/cds-hindi/render.ts <sittingId> <maths|gk> <outDir> --thumbs
 *
 * --pages takes 0-based page indexes ("5-23" = every page 5..23, or "5,7,9"),
 * --english adds the page after each (the English twin of a Hindi page),
 * --thumbs renders every page small, to find where a question range sits.
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { requirePaper, requireSitting } from "./lib";

function parsePages(spec: string): number[] {
  return spec.split(",").flatMap((part) => {
    const [a, b] = part.split("-").map(Number);
    if (!Number.isInteger(a) || (b !== undefined && !Number.isInteger(b))) throw new Error(`bad --pages "${spec}"`);
    return b === undefined ? [a] : Array.from({ length: b - a + 1 }, (_, i) => a + i);
  });
}

function main() {
  const args = process.argv.slice(2);
  const [sittingId, paperArg, outDir] = args.filter((a) => !a.startsWith("--"));
  if (!outDir) throw new Error("usage: tsx scripts/cds-hindi/render.ts <sittingId> <maths|gk> <outDir> --pages=a-b [--english] | --thumbs");
  const sitting = requireSitting(sittingId);
  const paper = requirePaper(paperArg);
  const booklet = sitting.papers[paper];
  if (!booklet) throw new Error(`${sitting.id} has no ${paper} paper`);
  const flag = (k: string) => args.find((a) => a.startsWith(`--${k}=`))?.split("=")[1];
  const thumbs = args.includes("--thumbs");
  const spec = flag("pages");
  if (!thumbs && !spec) throw new Error("give --pages=a-b or --thumbs");
  const base = thumbs ? [] : parsePages(spec!);
  const pages = args.includes("--english") ? [...new Set(base.flatMap((p) => [p, p + 1]))] : base;
  const scale = thumbs ? "0.45" : (flag("scale") ?? "2.2");
  const dir = join(outDir, `${sitting.id}-${paper}${thumbs ? "-thumbs" : ""}`);
  mkdirSync(dir, { recursive: true });
  const py = `
import fitz, sys
pdf, outdir, scale = sys.argv[1], sys.argv[2], float(sys.argv[3])
d = fitz.open(pdf)
pages = [int(x) for x in sys.argv[4:]] or list(range(d.page_count))
for i in pages:
    if i < d.page_count:
        d[i].get_pixmap(matrix=fitz.Matrix(scale, scale)).save(f"{outdir}/p{i:02d}.png")
print(f"rendered {len(pages)} of {d.page_count} pages to {outdir}")
`;
  const res = spawnSync("python", ["-c", py, booklet.pdf, dir, scale, ...pages.map(String)], { encoding: "utf8", stdio: "inherit" });
  if (res.status !== 0) process.exit(res.status ?? 1);
}

main();
