import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_IT_RATIOS_NOTE } from "./ratios";
import { KT_MA_IT_ANGLES_NOTE } from "./angles";
import { KT_MA_IT_COMPLEMENTARY_NOTE } from "./complementary";
import { KT_MA_IT_IDENTITIES_NOTE } from "./identities";

export { KT_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/introduction-to-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-it-` here and `ktmit-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "ktm-it-ratios": KT_MA_IT_RATIOS_NOTE,
  "ktm-it-angles": KT_MA_IT_ANGLES_NOTE,
  "ktm-it-complementary": KT_MA_IT_COMPLEMENTARY_NOTE,
  "ktm-it-identities": KT_MA_IT_IDENTITIES_NOTE,
};

export const KT_MA_IT_SLUGS = Object.keys(KT_MA_IT_NOTES);
