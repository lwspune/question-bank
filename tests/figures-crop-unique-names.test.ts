/**
 * cropFigures names each crop file after its ref with every non-Latin
 * character dropped, so two refs that differ only in Devanagari ("Ex चित्रवर्णनम् (१)"
 * and "Ex चित्रवर्णनम् (२)") both became fig-Ex.png: the second crop overwrote
 * the first and both refs pointed at one file. Each ref must get its own file.
 */
import { describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cropFigures } from "../scripts/lib/figures/crop";

const hasFitz = spawnSync("python", ["-c", "import fitz, PIL"]).status === 0;

describe.skipIf(!hasFitz)("cropFigures file names", () => {
  it("gives refs that differ only in non-Latin characters separate files", () => {
    const dir = mkdtempSync(join(tmpdir(), "crop-names-"));
    try {
      const pdf = join(dir, "two.pdf");
      // One page, left half red and right half blue, so the two crops differ.
      const make = spawnSync("python", ["-c", `
import fitz, sys
d = fitz.open(); p = d.new_page(width=200, height=100)
p.draw_rect(fitz.Rect(0, 0, 100, 100), fill=(1, 0, 0), color=None)
p.draw_rect(fitz.Rect(100, 0, 200, 100), fill=(0, 0, 1), color=None)
d.save(sys.argv[1])`, pdf]);
      expect(make.status).toBe(0);
      const out = cropFigures(pdf, {
        "Ex चित्रम् (१)": { page: 0, bbox: [0, 0, 0.5, 1] },
        "Ex चित्रम् (२)": { page: 0, bbox: [0.5, 0, 1, 1] },
      }, join(dir, "out"));
      const a = out["Ex चित्रम् (१)"], b = out["Ex चित्रम् (२)"];
      expect(a).not.toBe(b);
      expect(existsSync(a) && existsSync(b)).toBe(true);
      expect(readFileSync(a).equals(readFileSync(b))).toBe(false);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
