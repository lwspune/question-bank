import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_PL_GRAPHICAL_NOTE } from "./graphical";
import { MT_MA_PL_RATIOS_NOTE } from "./ratios";
import { MT_MA_PL_SUBSTITUTION_NOTE } from "./substitution";
import { MT_MA_PL_ELIMINATION_NOTE } from "./elimination";

export { MT_MA_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/pair-of-linear-equations-in-two-variables/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-pl-` here and `mtmpl-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_PL_NOTES: Record<string, SubtopicNote> = {
  "mtm-pl-graphical": MT_MA_PL_GRAPHICAL_NOTE,
  "mtm-pl-ratios": MT_MA_PL_RATIOS_NOTE,
  "mtm-pl-substitution": MT_MA_PL_SUBSTITUTION_NOTE,
  "mtm-pl-elimination": MT_MA_PL_ELIMINATION_NOTE,
};

export const MT_MA_PL_SLUGS = Object.keys(MT_MA_PL_NOTES);
