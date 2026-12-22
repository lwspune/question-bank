import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_PL_GRAPHICAL_NOTE } from "./graphical";
import { KT_MA_PL_RATIOS_NOTE } from "./ratios";
import { KT_MA_PL_ELIMINATION_NOTE } from "./elimination";

export { KT_MA_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/pair-of-linear-equations-in-two-variables/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-pl-` here and `ktmpl-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_PL_NOTES: Record<string, SubtopicNote> = {
  "ktm-pl-graphical": KT_MA_PL_GRAPHICAL_NOTE,
  "ktm-pl-ratios": KT_MA_PL_RATIOS_NOTE,
  "ktm-pl-elimination": KT_MA_PL_ELIMINATION_NOTE,
};

export const KT_MA_PL_SLUGS = Object.keys(KT_MA_PL_NOTES);
