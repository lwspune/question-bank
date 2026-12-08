/**
 * A lone backslash in a notes source string (2026-12-08).
 *
 * In an ordinary TS string "\(" is "(", "\times" is a TAB plus "imes" and
 * "\frac" a form feed plus "rac": the maths silently stops rendering. Nine RMS
 * CET Class 6 files shipped 145 of them to the branch; notes:latex saw only the
 * two that sat in a formula's own `latex` field (a KaTeX error), because a
 * prose "\(16 \div 40\)" just reads "(16 div 40)". So the check is on the
 * SOURCE: an odd run of backslashes before anything but n, u, a quote or a
 * backtick is a mistake. Code comments are skipped.
 *
 * A ratchet: shipped chapters that already carry one are listed with their
 * count (backfill candidate, SUGGESTIONS.md) and may only go down.
 */
import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const BS = String.fromCharCode(92);
const ALLOWED_NEXT = new Set(["n", "u", '"', "'", "`"]);

/** How many lone backslashes a line of source holds (0 for a comment line). */
function loneBackslashes(line: string): number {
  const t = line.trim();
  if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*")) return 0;
  let n = 0;
  for (let j = 0; j < line.length; ) {
    if (line[j] !== BS) {
      j++;
      continue;
    }
    let k = j;
    while (k < line.length && line[k] === BS) k++;
    if ((k - j) % 2 === 1 && !ALLOWED_NEXT.has(line[k] ?? "")) n++;
    j = k;
  }
  return n;
}

/** Backslashes shipped before the check (2026-12-08); each may only go down. */
const BASELINE: Record<string, number> = {
  "src/app/notes/mht-cet-chemistry/alcohols-phenols-and-ethers/_data/cetalc-classification.ts": 5,
  "src/app/notes/mht-cet-chemistry/alcohols-phenols-and-ethers/_data/cetalc-nomenclature.ts": 15,
  "src/app/notes/mht-cet-chemistry/basic-principles-of-organic-chemistry/_data/cetbp-nomenclature-and-functional-groups.ts": 12,
  "src/app/notes/mht-cet-chemistry/halogen-derivatives/_data/cethal-classification-and-properties.ts": 5,
  "src/app/notes/mht-cet-chemistry/solid-state/_data/cetss-defects-and-properties.ts": 4,
  "src/app/notes/mht-cet-maths/applications-of-definite-integral/_data/conic-regions.ts": 37,
  "src/app/notes/mht-cet-maths/limits/_data/continuity-at-a-point.ts": 15,
  "src/app/notes/mht-cet-maths/permutations-and-combinations/_data/arrangements-with-constraints.ts": 16,
  "src/app/notes/mht-cet-maths/permutations-and-combinations/_data/circular-arrangements.ts": 20,
};

function tsFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return tsFiles(p);
    return p.endsWith(".ts") ? [p] : [];
  });
}

describe("loneBackslashes", () => {
  it("counts a backslash that a TS string would swallow", () => {
    expect(loneBackslashes(`"So 1% is ${BS}(16 ${BS}div 40${BS})."`)).toBe(3);
    expect(loneBackslashes(`latex: "N = ${BS}frac{P ${BS}times 100}{x}",`)).toBe(2);
  });

  it("allows a doubled backslash, a newline escape and a comment", () => {
    expect(loneBackslashes(`"${BS}${BS}(16 ${BS}${BS}div 40${BS}${BS}).${BS}n" +`)).toBe(0);
    expect(loneBackslashes(`  // written without ${BS}equiv`)).toBe(0);
  });
});

describe("notes sources", () => {
  it("gain no lone backslash", () => {
    const counts: Record<string, number> = {};
    for (const f of tsFiles("src/app/notes")) {
      if (!f.includes("_data")) continue;
      const n = readFileSync(f, "utf8").split("\n").reduce((s, l) => s + loneBackslashes(l), 0);
      if (n) counts[f.split(BS).join("/")] = n;
    }
    const over = Object.entries(counts).filter(([f, n]) => n > (BASELINE[f] ?? 0));
    expect(over).toEqual([]);
  });
});
