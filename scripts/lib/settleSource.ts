/**
 * A question is changed only to match its original source, never because the
 * change makes the maths work (owner, 2027-01-01, said three times). So every
 * change to what the question SAYS must carry what the original prints, where,
 * and whose slip it was. The person writing the decision reads the page
 * themselves; a helper's note is not a source. Spec: tests/settle-source.test.ts.
 */
export const SLIPS = ["ours", "our source file", "misprint in the paper"] as const;
export type Source = { file: string; at: string; prints: string; slip: (typeof SLIPS)[number] };

const QUESTION_FIELDS = [
  "stem", "text", "options", "optionFix", "newKey", "newNumeric", "newNumericMax", "format", "figure", "optionFigures", "questionNumber", "hindiStem",
] as const;
type Change = Partial<Record<(typeof QUESTION_FIELDS)[number], unknown>> & { source?: Source };

/** Why this decision may not be written yet, or null. A solution, hint or step change alone needs no source. */
export function sourceProblem(d: Change): string | null {
  const changed = QUESTION_FIELDS.filter((f) => d[f] !== undefined);
  if (changed.length === 0) return null;
  if (!d.source) return `changes ${changed.join(", ")} without saying what the original prints (source: file, at, prints, slip)`;
  for (const f of ["file", "at", "prints"] as const) if (!d.source[f]?.trim()) return `source.${f} is empty`;
  if (!SLIPS.includes(d.source.slip)) return `source.slip must be one of: ${SLIPS.join(" | ")}`;
  return null;
}
