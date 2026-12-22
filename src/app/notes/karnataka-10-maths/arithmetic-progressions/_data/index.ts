import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_AP_DIFFERENCE_NOTE } from "./difference";
import { KT_MA_AP_TERMS_NOTE } from "./terms";
import { KT_MA_AP_SUMS_NOTE } from "./sums";

export { KT_MA_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/arithmetic-progressions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-ap-` here and `ktmap-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_AP_NOTES: Record<string, SubtopicNote> = {
  "ktm-ap-difference": KT_MA_AP_DIFFERENCE_NOTE,
  "ktm-ap-terms": KT_MA_AP_TERMS_NOTE,
  "ktm-ap-sums": KT_MA_AP_SUMS_NOTE,
};

export const KT_MA_AP_SLUGS = Object.keys(KT_MA_AP_NOTES);
