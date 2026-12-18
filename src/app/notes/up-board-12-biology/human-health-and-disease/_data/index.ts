import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_HH_DISEASES_NOTE } from "./diseases";
import { UP_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { UP_BI_HH_CANCER_NOTE } from "./cancer";
import { UP_BI_HH_DRUGS_NOTE } from "./drugs";

export { UP_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/human-health-and-disease/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-hh-` here and `upbhh-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "upb-hh-diseases": UP_BI_HH_DISEASES_NOTE,
  "upb-hh-immunity": UP_BI_HH_IMMUNITY_NOTE,
  "upb-hh-cancer": UP_BI_HH_CANCER_NOTE,
  "upb-hh-drugs": UP_BI_HH_DRUGS_NOTE,
};

export const UP_BI_HH_SLUGS = Object.keys(UP_BI_HH_NOTES);
