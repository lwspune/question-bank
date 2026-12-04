/**
 * The SSC lane's watermark gate (2026-12-02). Spec: tests/ssc-cgl-watermark-gate.test.ts.
 *
 * commit.ts scores every figure file with the shared check
 * (scripts/lib/figures/watermark.ts) before anything is written; a figure over
 * the threshold is a validation error, so a dry run shows it and --apply refuses.
 * SSC charts are often blue (461 of 3,960 figures trip the threshold with no
 * watermark, measured 2026-12-02), so a person looks and, when the figure is
 * clean, records `<shift>/<file>` in watermark-clean.json. Only a figure someone
 * has looked at goes in that list.
 */
import { figureWatermarkIssue } from "../lib/figures/watermark";

export type ScoredFigure = { shift: string; file: string; fraction: number };

const baseName = (path: string) => path.split(/[\\/]/).pop() ?? path;

/** The looked-at list's key for one figure. */
export const cleanKey = (shift: string, file: string) => `${shift}/${baseName(file)}`;

/** One refusal per figure over the threshold that nobody has recorded as clean. */
export function watermarkErrors(scored: readonly ScoredFigure[], clean: ReadonlySet<string>): string[] {
  return scored
    .map((s) =>
      figureWatermarkIssue(`${s.shift} ${baseName(s.file)}`, s.fraction, clean.has(cleanKey(s.shift, s.file)) ? "none" : undefined),
    )
    .filter((e): e is string => e !== null)
    .map((e) => e.replace(/set figure\.watermark = "none"\.$/, "add it to scripts/ssc-cgl/watermark-clean.json."));
}
