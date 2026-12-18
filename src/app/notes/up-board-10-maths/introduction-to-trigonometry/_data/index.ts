import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_IT_RATIOS_NOTE } from "./ratios";
import { UT_MA_IT_SPECIFIC_ANGLES_NOTE } from "./specific-angles";
import { UT_MA_IT_IDENTITIES_NOTE } from "./identities";

export { UT_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/introduction-to-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-it-` here and `utmit-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "utm-it-ratios": UT_MA_IT_RATIOS_NOTE,
  "utm-it-specific-angles": UT_MA_IT_SPECIFIC_ANGLES_NOTE,
  "utm-it-identities": UT_MA_IT_IDENTITIES_NOTE,
};

export const UT_MA_IT_SLUGS = Object.keys(UT_MA_IT_NOTES);
