import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_EE_ECOSYSTEM_NOTE } from "./ecosystem";
import { HSC_BI_EE_ENERGY_FLOW_NOTE } from "./energy-flow";
import { HSC_BI_EE_PYRAMIDS_NOTE } from "./pyramids";
import { HSC_BI_EE_NUTRIENT_CYCLES_NOTE } from "./nutrient-cycles";
import { HSC_BI_EE_SUCCESSION_NOTE } from "./succession";

export { HSC_BI_EE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/ecosystems-and-energy-flow/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-ee-` here and `hscbee-` on concept slugs.
 *
 * 5 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_EE_NOTES: Record<string, SubtopicNote> = {
  "hscb-ee-ecosystem": HSC_BI_EE_ECOSYSTEM_NOTE,
  "hscb-ee-energy-flow": HSC_BI_EE_ENERGY_FLOW_NOTE,
  "hscb-ee-pyramids": HSC_BI_EE_PYRAMIDS_NOTE,
  "hscb-ee-nutrient-cycles": HSC_BI_EE_NUTRIENT_CYCLES_NOTE,
  "hscb-ee-succession": HSC_BI_EE_SUCCESSION_NOTE,
};

export const HSC_BI_EE_SLUGS = Object.keys(HSC_BI_EE_NOTES);
