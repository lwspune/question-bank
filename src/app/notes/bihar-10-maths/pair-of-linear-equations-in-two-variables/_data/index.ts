import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_PL_GRAPHICAL_NOTE } from "./graphical";
import { BT_MA_PL_RATIOS_NOTE } from "./ratios";
import { BT_MA_PL_SUBSTITUTION_NOTE } from "./substitution";
import { BT_MA_PL_ELIMINATION_NOTE } from "./elimination";
import { BT_MA_PL_CROSS_NOTE } from "./cross";
import { BT_MA_PL_REDUCIBLE_NOTE } from "./reducible";

export { BT_MA_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/pair-of-linear-equations-in-two-variables/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-pl-` here and `btmpl-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_PL_NOTES: Record<string, SubtopicNote> = {
  "btm-pl-graphical": BT_MA_PL_GRAPHICAL_NOTE,
  "btm-pl-ratios": BT_MA_PL_RATIOS_NOTE,
  "btm-pl-substitution": BT_MA_PL_SUBSTITUTION_NOTE,
  "btm-pl-elimination": BT_MA_PL_ELIMINATION_NOTE,
  "btm-pl-cross": BT_MA_PL_CROSS_NOTE,
  "btm-pl-reducible": BT_MA_PL_REDUCIBLE_NOTE,
};

export const BT_MA_PL_SLUGS = Object.keys(BT_MA_PL_NOTES);
