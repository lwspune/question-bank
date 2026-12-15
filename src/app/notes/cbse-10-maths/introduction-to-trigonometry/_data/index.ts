import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_IT_RATIOS_NOTE } from "./ratios";
import { CT_MA_IT_SPECIFIC_NOTE } from "./specific";
import { CT_MA_IT_IDENTITIES_NOTE } from "./identities";

export { CT_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/introduction-to-trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-it-` here and `ctmit-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "ctm-it-ratios": CT_MA_IT_RATIOS_NOTE,
  "ctm-it-specific": CT_MA_IT_SPECIFIC_NOTE,
  "ctm-it-identities": CT_MA_IT_IDENTITIES_NOTE,
};

export const CT_MA_IT_SLUGS = Object.keys(CT_MA_IT_NOTES);
