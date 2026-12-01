/**
 * The previous and next question of the same paper, for the page's "Q14 of
 * this paper" links. Pure. Spec: tests/question-pages.test.ts.
 *
 * Ordered by the printed question number read as a number ("Q9" before "10");
 * an unnumbered question has no place in the order, so it gets no neighbours
 * and is nobody's neighbour.
 */
export type NumberedQuestion = { id: string; questionNumber: string | null };

function numberOf(q: NumberedQuestion): number | null {
  const m = /\d+(?:\.\d+)?/.exec(q.questionNumber ?? "");
  return m ? Number(m[0]) : null;
}

export function paperNeighbours(list: readonly NumberedQuestion[], id: string): { prev: string | null; next: string | null } {
  const ordered = list
    .map((q) => ({ id: q.id, n: numberOf(q) }))
    .filter((q): q is { id: string; n: number } => q.n !== null)
    .sort((a, b) => a.n - b.n || a.id.localeCompare(b.id));
  const at = ordered.findIndex((q) => q.id === id);
  if (at < 0) return { prev: null, next: null };
  return { prev: ordered[at - 1]?.id ?? null, next: ordered[at + 1]?.id ?? null };
}
