import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_PL_CONSISTENCY_NOTE } from "./consistency";
import { UT_MA_PL_SUBSTITUTION_NOTE } from "./substitution";
import { UT_MA_PL_ELIMINATION_NOTE } from "./elimination";

export { UT_MA_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/pair-of-linear-equations-in-two-variables/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-pl-` here and `utmpl-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_PL_NOTES: Record<string, SubtopicNote> = {
  "utm-pl-consistency": UT_MA_PL_CONSISTENCY_NOTE,
  "utm-pl-substitution": UT_MA_PL_SUBSTITUTION_NOTE,
  "utm-pl-elimination": UT_MA_PL_ELIMINATION_NOTE,
};

export const UT_MA_PL_SLUGS = Object.keys(UT_MA_PL_NOTES);
