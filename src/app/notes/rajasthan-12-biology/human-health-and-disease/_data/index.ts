import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_HH_DISEASES_NOTE } from "./diseases";
import { RJ_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { RJ_BI_HH_AIDS_NOTE } from "./aids";
import { RJ_BI_HH_DRUGS_NOTE } from "./drugs";

export { RJ_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/human-health-and-disease/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-hh-` here and `rjbhh-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "rjb-hh-diseases": RJ_BI_HH_DISEASES_NOTE,
  "rjb-hh-immunity": RJ_BI_HH_IMMUNITY_NOTE,
  "rjb-hh-aids": RJ_BI_HH_AIDS_NOTE,
  "rjb-hh-drugs": RJ_BI_HH_DRUGS_NOTE,
};

export const RJ_BI_HH_SLUGS = Object.keys(RJ_BI_HH_NOTES);
