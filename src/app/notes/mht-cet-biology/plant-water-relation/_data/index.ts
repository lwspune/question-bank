import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_PW_PROPERTIES_NOTE } from "./properties";
import { CET_BI_PW_ROOT_NOTE } from "./root";
import { CET_BI_PW_SOIL_WATER_NOTE } from "./soil-water";
import { CET_BI_PW_ABSORPTION_NOTE } from "./absorption";
import { CET_BI_PW_WATER_POTENTIAL_NOTE } from "./water-potential";
import { CET_BI_PW_PLASMOLYSIS_NOTE } from "./plasmolysis";
import { CET_BI_PW_PATH_NOTE } from "./path";
import { CET_BI_PW_MECHANISM_NOTE } from "./mechanism";
import { CET_BI_PW_TRANSLOCATION_NOTE } from "./translocation";
import { CET_BI_PW_MINERALS_NOTE } from "./minerals";
import { CET_BI_PW_FOOD_NOTE } from "./food";
import { CET_BI_PW_TRANSPIRATION_NOTE } from "./transpiration";
import { CET_BI_PW_STOMATA_NOTE } from "./stomata";

export { CET_BI_PW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/plant-water-relation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-pw-` here and `cetbpw-` on concept slugs.
 *
 * 13 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_PW_NOTES: Record<string, SubtopicNote> = {
  "cetb-pw-properties": CET_BI_PW_PROPERTIES_NOTE,
  "cetb-pw-root": CET_BI_PW_ROOT_NOTE,
  "cetb-pw-soil-water": CET_BI_PW_SOIL_WATER_NOTE,
  "cetb-pw-absorption": CET_BI_PW_ABSORPTION_NOTE,
  "cetb-pw-water-potential": CET_BI_PW_WATER_POTENTIAL_NOTE,
  "cetb-pw-plasmolysis": CET_BI_PW_PLASMOLYSIS_NOTE,
  "cetb-pw-path": CET_BI_PW_PATH_NOTE,
  "cetb-pw-mechanism": CET_BI_PW_MECHANISM_NOTE,
  "cetb-pw-translocation": CET_BI_PW_TRANSLOCATION_NOTE,
  "cetb-pw-minerals": CET_BI_PW_MINERALS_NOTE,
  "cetb-pw-food": CET_BI_PW_FOOD_NOTE,
  "cetb-pw-transpiration": CET_BI_PW_TRANSPIRATION_NOTE,
  "cetb-pw-stomata": CET_BI_PW_STOMATA_NOTE,
};

export const CET_BI_PW_SLUGS = Object.keys(CET_BI_PW_NOTES);
