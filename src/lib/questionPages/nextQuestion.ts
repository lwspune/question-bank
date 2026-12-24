/**
 * The question page's Next question button (owner, 2026-12-24). Of the
 * visitors who arrive on a question page from outside and stay, more than half
 * go on to another question page, so the page offers one straight under the
 * answer.
 *
 * The chapter's pages in one fixed order (topic, then newest first, then id),
 * and Next is the one after this page, wrapping at the end. One order for the
 * whole chapter means following Next never loops between two pages: it walks
 * every question once. Copies of this same question in other papers (its
 * repeat group) are skipped, since the "same question in other papers" list
 * already shows them.
 *
 * Pure. Spec: tests/question-pages-next.test.ts.
 */

export type NextCandidate = { id: string; subtopic_id: string | null; pyq_year: number | null };

export type NextPick = { id: string; sameTopic: boolean };

function order(a: NextCandidate, b: NextCandidate): number {
  if (a.subtopic_id !== b.subtopic_id) {
    if (a.subtopic_id === null) return 1;
    if (b.subtopic_id === null) return -1;
    return a.subtopic_id < b.subtopic_id ? -1 : 1;
  }
  if (a.pyq_year !== b.pyq_year) {
    if (a.pyq_year === null) return 1;
    if (b.pyq_year === null) return -1;
    return b.pyq_year - a.pyq_year;
  }
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

export function nextQuestion(rows: readonly NextCandidate[], currentId: string, skipIds: ReadonlySet<string>): NextPick | null {
  const ordered = [...rows].sort(order);
  const at = ordered.findIndex((r) => r.id === currentId);
  if (at < 0) return null;
  const current = ordered[at];
  for (let step = 1; step < ordered.length; step++) {
    const r = ordered[(at + step) % ordered.length];
    if (r.id === currentId || skipIds.has(r.id)) continue;
    return { id: r.id, sameTopic: current.subtopic_id !== null && r.subtopic_id === current.subtopic_id };
  }
  return null;
}
