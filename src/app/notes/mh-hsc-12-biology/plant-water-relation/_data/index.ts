import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_PW_PROPERTIES_NOTE } from "./properties";
import { HSC_BI_PW_ROOT_NOTE } from "./root";
import { HSC_BI_PW_SOIL_WATER_NOTE } from "./soil-water";
import { HSC_BI_PW_ABSORPTION_NOTE } from "./absorption";
import { HSC_BI_PW_WATER_POTENTIAL_NOTE } from "./water-potential";
import { HSC_BI_PW_PLASMOLYSIS_NOTE } from "./plasmolysis";
import { HSC_BI_PW_PATH_NOTE } from "./path";
import { HSC_BI_PW_MECHANISM_NOTE } from "./mechanism";
import { HSC_BI_PW_TRANSLOCATION_NOTE } from "./translocation";
import { HSC_BI_PW_MINERALS_NOTE } from "./minerals";
import { HSC_BI_PW_FOOD_NOTE } from "./food";
import { HSC_BI_PW_TRANSPIRATION_NOTE } from "./transpiration";
import { HSC_BI_PW_STOMATA_NOTE } from "./stomata";

export { HSC_BI_PW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/plant-water-relation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-pw-` here and `hscbpw-` on concept slugs.
 *
 * 13 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_PW_NOTES: Record<string, SubtopicNote> = {
  "hscb-pw-properties": HSC_BI_PW_PROPERTIES_NOTE,
  "hscb-pw-root": HSC_BI_PW_ROOT_NOTE,
  "hscb-pw-soil-water": HSC_BI_PW_SOIL_WATER_NOTE,
  "hscb-pw-absorption": HSC_BI_PW_ABSORPTION_NOTE,
  "hscb-pw-water-potential": HSC_BI_PW_WATER_POTENTIAL_NOTE,
  "hscb-pw-plasmolysis": HSC_BI_PW_PLASMOLYSIS_NOTE,
  "hscb-pw-path": HSC_BI_PW_PATH_NOTE,
  "hscb-pw-mechanism": HSC_BI_PW_MECHANISM_NOTE,
  "hscb-pw-translocation": HSC_BI_PW_TRANSLOCATION_NOTE,
  "hscb-pw-minerals": HSC_BI_PW_MINERALS_NOTE,
  "hscb-pw-food": HSC_BI_PW_FOOD_NOTE,
  "hscb-pw-transpiration": HSC_BI_PW_TRANSPIRATION_NOTE,
  "hscb-pw-stomata": HSC_BI_PW_STOMATA_NOTE,
};

export const HSC_BI_PW_SLUGS = Object.keys(HSC_BI_PW_NOTES);
