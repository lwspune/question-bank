import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_HH_DISEASES_NOTE } from "./diseases";
import { KA_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { KA_BI_HH_AIDS_NOTE } from "./aids";
import { KA_BI_HH_CANCER_NOTE } from "./cancer";
import { KA_BI_HH_DRUGS_NOTE } from "./drugs";

export { KA_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/human-health-and-disease/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-hh-` here and `kabhh-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "kab-hh-diseases": KA_BI_HH_DISEASES_NOTE,
  "kab-hh-immunity": KA_BI_HH_IMMUNITY_NOTE,
  "kab-hh-aids": KA_BI_HH_AIDS_NOTE,
  "kab-hh-cancer": KA_BI_HH_CANCER_NOTE,
  "kab-hh-drugs": KA_BI_HH_DRUGS_NOTE,
};

export const KA_BI_HH_SLUGS = Object.keys(KA_BI_HH_NOTES);
