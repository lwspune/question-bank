import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_HH_DISEASES_NOTE } from "./diseases";
import { CB_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { CB_BI_HH_AIDS_NOTE } from "./aids";
import { CB_BI_HH_CANCER_NOTE } from "./cancer";
import { CB_BI_HH_DRUGS_NOTE } from "./drugs";

export { CB_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/human-health-and-disease/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-hh-` here and `cbbhh-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "cbb-hh-diseases": CB_BI_HH_DISEASES_NOTE,
  "cbb-hh-immunity": CB_BI_HH_IMMUNITY_NOTE,
  "cbb-hh-aids": CB_BI_HH_AIDS_NOTE,
  "cbb-hh-cancer": CB_BI_HH_CANCER_NOTE,
  "cbb-hh-drugs": CB_BI_HH_DRUGS_NOTE,
};

export const CB_BI_HH_SLUGS = Object.keys(CB_BI_HH_NOTES);
