/**
 * The order of the subject chips on a PYQs exam page (owner, 2026-12-07): the
 * chosen subject first, then the rest in their own order (marks a paper).
 * Returns indexes into the subject list. Pure. Spec: tests/pyqs-subject-first.test.ts.
 */
export function subjectTabOrder(keys: readonly string[], active: number): number[] {
  const all = keys.map((_, i) => i);
  if (active <= 0 || active >= keys.length) return all;
  return [active, ...all.filter((i) => i !== active)];
}
