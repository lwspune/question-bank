import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_DF_POSITION_NOTE } from "./position";
import { BH_CH_DF_CONFIGURATIONS_NOTE } from "./configurations";
import { BH_CH_DF_GENERAL_NOTE } from "./general";
import { BH_CH_DF_LANTHANOIDS_NOTE } from "./lanthanoids";

export { BH_CH_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/d-and-f-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-df-` here and `bhcdf-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_DF_NOTES: Record<string, SubtopicNote> = {
  "bhc-df-position": BH_CH_DF_POSITION_NOTE,
  "bhc-df-configurations": BH_CH_DF_CONFIGURATIONS_NOTE,
  "bhc-df-general": BH_CH_DF_GENERAL_NOTE,
  "bhc-df-lanthanoids": BH_CH_DF_LANTHANOIDS_NOTE,
};

export const BH_CH_DF_SLUGS = Object.keys(BH_CH_DF_NOTES);
