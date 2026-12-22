import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_DF_PLACEMENT_NOTE } from "./placement";
import { RJ_CH_DF_PROPERTIES_NOTE } from "./properties";
import { RJ_CH_DF_LANTHANOIDS_NOTE } from "./lanthanoids";
import { RJ_CH_DF_ACTINOIDS_NOTE } from "./actinoids";
import { RJ_CH_DF_USES_NOTE } from "./uses";

export { RJ_CH_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/d-and-f-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-df-` here and `rjcdf-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_DF_NOTES: Record<string, SubtopicNote> = {
  "rjc-df-placement": RJ_CH_DF_PLACEMENT_NOTE,
  "rjc-df-properties": RJ_CH_DF_PROPERTIES_NOTE,
  "rjc-df-lanthanoids": RJ_CH_DF_LANTHANOIDS_NOTE,
  "rjc-df-actinoids": RJ_CH_DF_ACTINOIDS_NOTE,
  "rjc-df-uses": RJ_CH_DF_USES_NOTE,
};

export const RJ_CH_DF_SLUGS = Object.keys(RJ_CH_DF_NOTES);
