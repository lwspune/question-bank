import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_HH_DISEASES_NOTE } from "./diseases";
import { BH_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { BH_BI_HH_AIDS_NOTE } from "./aids";
import { BH_BI_HH_CANCER_NOTE } from "./cancer";
import { BH_BI_HH_DRUGS_NOTE } from "./drugs";

export { BH_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/human-health-and-disease/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-hh-` here and `bhbhh-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "bhb-hh-diseases": BH_BI_HH_DISEASES_NOTE,
  "bhb-hh-immunity": BH_BI_HH_IMMUNITY_NOTE,
  "bhb-hh-aids": BH_BI_HH_AIDS_NOTE,
  "bhb-hh-cancer": BH_BI_HH_CANCER_NOTE,
  "bhb-hh-drugs": BH_BI_HH_DRUGS_NOTE,
};

export const BH_BI_HH_SLUGS = Object.keys(BH_BI_HH_NOTES);
