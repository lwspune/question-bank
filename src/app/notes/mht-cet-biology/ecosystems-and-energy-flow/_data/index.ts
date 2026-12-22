import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_EE_ECOSYSTEM_NOTE } from "./ecosystem";
import { CET_BI_EE_ENERGY_FLOW_NOTE } from "./energy-flow";
import { CET_BI_EE_PYRAMIDS_NOTE } from "./pyramids";
import { CET_BI_EE_NUTRIENT_CYCLES_NOTE } from "./nutrient-cycles";
import { CET_BI_EE_SUCCESSION_NOTE } from "./succession";
import { CET_BI_EE_SERVICES_NOTE } from "./services";

export { CET_BI_EE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/ecosystems-and-energy-flow/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-ee-` here and `cetbee-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_EE_NOTES: Record<string, SubtopicNote> = {
  "cetb-ee-ecosystem": CET_BI_EE_ECOSYSTEM_NOTE,
  "cetb-ee-energy-flow": CET_BI_EE_ENERGY_FLOW_NOTE,
  "cetb-ee-pyramids": CET_BI_EE_PYRAMIDS_NOTE,
  "cetb-ee-nutrient-cycles": CET_BI_EE_NUTRIENT_CYCLES_NOTE,
  "cetb-ee-succession": CET_BI_EE_SUCCESSION_NOTE,
  "cetb-ee-services": CET_BI_EE_SERVICES_NOTE,
};

export const CET_BI_EE_SLUGS = Object.keys(CET_BI_EE_NOTES);
