/**
 * A chapter's one result bar (owner, 2026-12-05): right · wrong · seen · not
 * done, as widths in percent of the chapter's question count. "Seen" is an
 * answer with no verdict (a written or numeric reveal, or a solution opened
 * without a pick: migration 0313); "not done" is the track left over. A
 * non-zero segment gets at least MIN_WIDTH so one answer in 333 still shows;
 * the widest segment gives the width back so the three never pass 100.
 *
 * Pure. Spec: tests/pyqs-result-bar.test.ts. Drawn by ChapterResultBar.
 */
export const MIN_WIDTH = 2;

export type ResultSegments = {
  right: number;
  wrong: number;
  seen: number;
  started: boolean;
  /** The bar's words for a screen reader (the bar is colour only). */
  label: string;
};

export function resultSegments(input: { count: number; answered: number; graded: number; right: number }): ResultSegments {
  const count = Math.max(0, Math.floor(input.count));
  const answered = clamp(input.answered, count);
  const graded = clamp(input.graded, answered);
  const right = clamp(input.right, graded);
  const wrong = graded - right;
  const seen = answered - graded;

  if (answered === 0 || count === 0) {
    return { right: 0, wrong: 0, seen: 0, started: false, label: `Not started: 0 of ${count} done` };
  }

  const widths = [right, wrong, seen].map((n) => (n > 0 ? Math.max(MIN_WIDTH, (100 * n) / count) : 0));
  const over = widths.reduce((a, b) => a + b, 0) - 100;
  if (over > 0) {
    const widest = widths.indexOf(Math.max(...widths));
    widths[widest] -= over;
  }
  const [r, w, s] = widths.map((x) => Math.round(x * 100) / 100);

  const parts = [
    right > 0 && `${right} right`,
    wrong > 0 && `${wrong} wrong`,
    seen > 0 && `${seen} seen without a mark`,
  ].filter(Boolean);
  return { right: r, wrong: w, seen: s, started: true, label: `${answered} of ${count} done: ${parts.join(", ")}` };
}

function clamp(n: number, max: number): number {
  return Math.min(Math.max(0, Math.floor(n)), max);
}
