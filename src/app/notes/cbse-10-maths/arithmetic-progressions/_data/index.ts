import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_AP_BASICS_NOTE } from "./basics";
import { CT_MA_AP_NTH_TERM_NOTE } from "./nth-term";
import { CT_MA_AP_SUM_NOTE } from "./sum";
import { CT_MA_AP_HARDER_NOTE } from "./harder";

export { CT_MA_AP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/arithmetic-progressions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-ap-` here and `ctmap-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_AP_NOTES: Record<string, SubtopicNote> = {
  "ctm-ap-basics": CT_MA_AP_BASICS_NOTE,
  "ctm-ap-nth-term": CT_MA_AP_NTH_TERM_NOTE,
  "ctm-ap-sum": CT_MA_AP_SUM_NOTE,
  "ctm-ap-harder": CT_MA_AP_HARDER_NOTE,
};

export const CT_MA_AP_SLUGS = Object.keys(CT_MA_AP_NOTES);
