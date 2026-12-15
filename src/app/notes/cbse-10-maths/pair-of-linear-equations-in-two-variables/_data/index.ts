import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_PL_GRAPHICAL_NOTE } from "./graphical";
import { CT_MA_PL_RATIOS_NOTE } from "./ratios";
import { CT_MA_PL_SUBSTITUTION_NOTE } from "./substitution";
import { CT_MA_PL_ELIMINATION_NOTE } from "./elimination";

export { CT_MA_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/pair-of-linear-equations-in-two-variables/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-pl-` here and `ctmpl-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_PL_NOTES: Record<string, SubtopicNote> = {
  "ctm-pl-graphical": CT_MA_PL_GRAPHICAL_NOTE,
  "ctm-pl-ratios": CT_MA_PL_RATIOS_NOTE,
  "ctm-pl-substitution": CT_MA_PL_SUBSTITUTION_NOTE,
  "ctm-pl-elimination": CT_MA_PL_ELIMINATION_NOTE,
};

export const CT_MA_PL_SLUGS = Object.keys(CT_MA_PL_NOTES);
