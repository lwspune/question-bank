import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_SN_FOOD_NOTE } from "./food";
import { AIS6_SN_BODY_NOTE } from "./body";
import { AIS6_SN_PLANTS_NOTE } from "./plants";
import { AIS6_SN_ANIMALS_NOTE } from "./animals";
import { AIS6_SN_WATER_NOTE } from "./water";
import { AIS6_SN_MATERIALS_NOTE } from "./materials";

export { AIS6_SCIENCE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-gk/science/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-sn-` here and `ais6sn-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/science.ts). Order matches `subtopicOrder`.
 */
export const AIS6_SCIENCE_NOTES: Record<string, SubtopicNote> = {
  "ais6-sn-food": AIS6_SN_FOOD_NOTE,
  "ais6-sn-body": AIS6_SN_BODY_NOTE,
  "ais6-sn-plants": AIS6_SN_PLANTS_NOTE,
  "ais6-sn-animals": AIS6_SN_ANIMALS_NOTE,
  "ais6-sn-water": AIS6_SN_WATER_NOTE,
  "ais6-sn-materials": AIS6_SN_MATERIALS_NOTE,
};

export const AIS6_SCIENCE_SLUGS = Object.keys(AIS6_SCIENCE_NOTES);
