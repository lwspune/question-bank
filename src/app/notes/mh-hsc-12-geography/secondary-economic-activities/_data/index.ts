import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_SE_NATURE_NOTE } from "./nature";
import { HSC_GE_SE_PHYSICAL_NOTE } from "./physical";
import { HSC_GE_SE_ECONOMIC_NOTE } from "./economic";
import { HSC_GE_SE_REGIONS_NOTE } from "./regions";
import { HSC_GE_SE_CLASSIFICATION_NOTE } from "./classification";

export { HSC_GE_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/secondary-economic-activities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-se-` here and `hscgse-` on concept slugs.
 *
 * 5 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_SE_NOTES: Record<string, SubtopicNote> = {
  "hscg-se-nature": HSC_GE_SE_NATURE_NOTE,
  "hscg-se-physical": HSC_GE_SE_PHYSICAL_NOTE,
  "hscg-se-economic": HSC_GE_SE_ECONOMIC_NOTE,
  "hscg-se-regions": HSC_GE_SE_REGIONS_NOTE,
  "hscg-se-classification": HSC_GE_SE_CLASSIFICATION_NOTE,
};

export const HSC_GE_SE_SLUGS = Object.keys(HSC_GE_SE_NOTES);
