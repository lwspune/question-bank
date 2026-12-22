import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_HH_DISEASES_NOTE } from "./diseases";
import { MP_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { MP_BI_HH_AIDS_NOTE } from "./aids";
import { MP_BI_HH_CANCER_NOTE } from "./cancer";
import { MP_BI_HH_DRUGS_NOTE } from "./drugs";

export { MP_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/human-health-and-disease/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-hh-` here and `mpbhh-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "mpb-hh-diseases": MP_BI_HH_DISEASES_NOTE,
  "mpb-hh-immunity": MP_BI_HH_IMMUNITY_NOTE,
  "mpb-hh-aids": MP_BI_HH_AIDS_NOTE,
  "mpb-hh-cancer": MP_BI_HH_CANCER_NOTE,
  "mpb-hh-drugs": MP_BI_HH_DRUGS_NOTE,
};

export const MP_BI_HH_SLUGS = Object.keys(MP_BI_HH_NOTES);
