/**
 * A chapter's formula page for V (2026-12-21), from the small generated list of
 * every /formula/<exam>/<subject>/<chapter> page (its tail is the chapter's
 * /questions tail), so V's route never imports the notes index the pages are
 * built from. Spec: tests/chat-formula-pages.test.ts.
 */
import { FORMULA_PAGE_TAILS } from "./formulaPages.generated";

let tails: Set<string> | null = null;

/** The chapter's formula page, or null when it has none. */
export function formulaPathFor(row: { examSlug: string; subjectSlug: string; chapterSlug: string }): string | null {
  tails ??= new Set(FORMULA_PAGE_TAILS);
  const tail = `${row.examSlug}/${row.subjectSlug}/${row.chapterSlug}`;
  return tails.has(tail) ? `/formula/${tail}` : null;
}
