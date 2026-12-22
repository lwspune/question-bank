import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_DF_POSITION_NOTE } from "./position";
import { KA_CH_DF_GENERAL_NOTE } from "./general";
import { KA_CH_DF_COMPOUNDS_NOTE } from "./compounds";
import { KA_CH_DF_LANTHANOIDS_NOTE } from "./lanthanoids";
import { KA_CH_DF_ACTINOIDS_NOTE } from "./actinoids";
import { KA_CH_DF_APPLICATIONS_NOTE } from "./applications";

export { KA_CH_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/d-and-f-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-df-` here and `kacdf-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_DF_NOTES: Record<string, SubtopicNote> = {
  "kac-df-position": KA_CH_DF_POSITION_NOTE,
  "kac-df-general": KA_CH_DF_GENERAL_NOTE,
  "kac-df-compounds": KA_CH_DF_COMPOUNDS_NOTE,
  "kac-df-lanthanoids": KA_CH_DF_LANTHANOIDS_NOTE,
  "kac-df-actinoids": KA_CH_DF_ACTINOIDS_NOTE,
  "kac-df-applications": KA_CH_DF_APPLICATIONS_NOTE,
};

export const KA_CH_DF_SLUGS = Object.keys(KA_CH_DF_NOTES);
