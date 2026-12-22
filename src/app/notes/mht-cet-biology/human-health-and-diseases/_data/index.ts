import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { CET_BI_HH_ANTIBODY_NOTE } from "./antibody";
import { CET_BI_HH_DISEASES_NOTE } from "./diseases";
import { CET_BI_HH_ADOLESCENCE_NOTE } from "./adolescence";
import { CET_BI_HH_ADDICTION_NOTE } from "./addiction";
import { CET_BI_HH_DRUGS_NOTE } from "./drugs";

export { CET_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/human-health-and-diseases/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-hh-` here and `cetbhh-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "cetb-hh-immunity": CET_BI_HH_IMMUNITY_NOTE,
  "cetb-hh-antibody": CET_BI_HH_ANTIBODY_NOTE,
  "cetb-hh-diseases": CET_BI_HH_DISEASES_NOTE,
  "cetb-hh-adolescence": CET_BI_HH_ADOLESCENCE_NOTE,
  "cetb-hh-addiction": CET_BI_HH_ADDICTION_NOTE,
  "cetb-hh-drugs": CET_BI_HH_DRUGS_NOTE,
};

export const CET_BI_HH_SLUGS = Object.keys(CET_BI_HH_NOTES);
