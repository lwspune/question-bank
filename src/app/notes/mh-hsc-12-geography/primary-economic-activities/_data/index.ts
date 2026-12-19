import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_PE_NATURE_NOTE } from "./nature";
import { HSC_GE_PE_HUNTING_NOTE } from "./hunting";
import { HSC_GE_PE_LUMBERING_NOTE } from "./lumbering";
import { HSC_GE_PE_FISHING_NOTE } from "./fishing";
import { HSC_GE_PE_ANIMAL_NOTE } from "./animal";
import { HSC_GE_PE_MINING_NOTE } from "./mining";
import { HSC_GE_PE_AGRICULTURE_NOTE } from "./agriculture";

export { HSC_GE_PE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/primary-economic-activities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-pe-` here and `hscgpe-` on concept slugs.
 *
 * 7 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_PE_NOTES: Record<string, SubtopicNote> = {
  "hscg-pe-nature": HSC_GE_PE_NATURE_NOTE,
  "hscg-pe-hunting": HSC_GE_PE_HUNTING_NOTE,
  "hscg-pe-lumbering": HSC_GE_PE_LUMBERING_NOTE,
  "hscg-pe-fishing": HSC_GE_PE_FISHING_NOTE,
  "hscg-pe-animal": HSC_GE_PE_ANIMAL_NOTE,
  "hscg-pe-mining": HSC_GE_PE_MINING_NOTE,
  "hscg-pe-agriculture": HSC_GE_PE_AGRICULTURE_NOTE,
};

export const HSC_GE_PE_SLUGS = Object.keys(HSC_GE_PE_NOTES);
