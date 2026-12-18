import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_DF_POSITION_NOTE } from "./position";
import { UP_CH_DF_CONFIGURATION_NOTE } from "./configuration";
import { UP_CH_DF_PROPERTIES_NOTE } from "./properties";
import { UP_CH_DF_COMPOUNDS_NOTE } from "./compounds";
import { UP_CH_DF_LANTHANOIDS_NOTE } from "./lanthanoids";
import { UP_CH_DF_ACTINOIDS_NOTE } from "./actinoids";

export { UP_CH_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/d-and-f-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-df-` here and `upcdf-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_DF_NOTES: Record<string, SubtopicNote> = {
  "upc-df-position": UP_CH_DF_POSITION_NOTE,
  "upc-df-configuration": UP_CH_DF_CONFIGURATION_NOTE,
  "upc-df-properties": UP_CH_DF_PROPERTIES_NOTE,
  "upc-df-compounds": UP_CH_DF_COMPOUNDS_NOTE,
  "upc-df-lanthanoids": UP_CH_DF_LANTHANOIDS_NOTE,
  "upc-df-actinoids": UP_CH_DF_ACTINOIDS_NOTE,
};

export const UP_CH_DF_SLUGS = Object.keys(UP_CH_DF_NOTES);
