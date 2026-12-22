import type { SubtopicNote } from "@/app/notes/_types";
import { BT_MA_IT_RATIOS_NOTE } from "./ratios";
import { BT_MA_IT_SPECIFIC_NOTE } from "./specific";
import { BT_MA_IT_COMPLEMENTARY_NOTE } from "./complementary";
import { BT_MA_IT_IDENTITIES_NOTE } from "./identities";

export { BT_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-maths/introduction-to-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btm-it-` here and `btmit-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "btm-it-ratios": BT_MA_IT_RATIOS_NOTE,
  "btm-it-specific": BT_MA_IT_SPECIFIC_NOTE,
  "btm-it-complementary": BT_MA_IT_COMPLEMENTARY_NOTE,
  "btm-it-identities": BT_MA_IT_IDENTITIES_NOTE,
};

export const BT_MA_IT_SLUGS = Object.keys(BT_MA_IT_NOTES);
