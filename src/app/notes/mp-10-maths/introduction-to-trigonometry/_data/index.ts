import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_IT_RATIOS_NOTE } from "./ratios";
import { MT_MA_IT_ANGLES_NOTE } from "./angles";
import { MT_MA_IT_IDENTITIES_NOTE } from "./identities";

export { MT_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/introduction-to-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-it-` here and `mtmit-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "mtm-it-ratios": MT_MA_IT_RATIOS_NOTE,
  "mtm-it-angles": MT_MA_IT_ANGLES_NOTE,
  "mtm-it-identities": MT_MA_IT_IDENTITIES_NOTE,
};

export const MT_MA_IT_SLUGS = Object.keys(MT_MA_IT_NOTES);
