/**
 * The label over a passage and its questions (2026-12-29). A passage's
 * questions stay together on /browse (migration 0392), but a page can end in
 * the middle of one, a filter can leave some out, and a chapter page shows
 * only the ones under each topic. A student who sees 2 of 7 must be told so.
 *
 * Pure. Spec: tests/passage-label.test.ts.
 */

/** A question's place in its passage: 1-based, of `total` in the chapter. */
export type PassagePlace = { pos: number; total: number };

/** Where the passage's other questions are, when the list knows. */
export type PassageCut = { previousPage?: boolean; nextPage?: boolean; otherTopics?: boolean };

const counted = (n: number) => `${n} question${n === 1 ? "" : "s"}`;

export function passageLabel(places: readonly (PassagePlace | null | undefined)[], cut: PassageCut = {}): string {
  const shown = places.length;
  const known = places.filter((p): p is PassagePlace => !!p);
  const total = known[0]?.total ?? shown;
  if (known.length !== shown || shown >= total) return `Set · ${counted(shown)}`;

  const pos = known.map((p) => p.pos).sort((a, b) => a - b);
  const first = pos[0];
  const last = pos[pos.length - 1];
  const run = last - first + 1 === shown;
  const head = !run
    ? `${shown} of ${counted(total)}`
    : shown === 1
      ? `Question ${first} of ${total}`
      : `Questions ${first} to ${last} of ${total}`;

  if (cut.otherTopics) return `${head}, the others are under other topics`;
  if (cut.previousPage && cut.nextPage) return `${head}, more on the pages before and after`;
  if (cut.nextPage) return `${head}, ${run && first === 1 ? "the rest" : "more"} on the next page`;
  if (cut.previousPage) return `${head}, ${run && last === total ? "the rest" : "more"} on the page before`;
  return head;
}
