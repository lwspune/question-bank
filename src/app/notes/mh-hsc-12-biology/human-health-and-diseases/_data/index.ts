import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_HH_IMMUNITY_NOTE } from "./immunity";
import { HSC_BI_HH_ANTIBODY_NOTE } from "./antibody";
import { HSC_BI_HH_DISEASES_NOTE } from "./diseases";
import { HSC_BI_HH_ADOLESCENCE_NOTE } from "./adolescence";
import { HSC_BI_HH_ADDICTION_NOTE } from "./addiction";
import { HSC_BI_HH_DRUGS_NOTE } from "./drugs";

export { HSC_BI_HH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/human-health-and-diseases/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-hh-` here and `hscbhh-` on concept slugs.
 *
 * 6 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_HH_NOTES: Record<string, SubtopicNote> = {
  "hscb-hh-immunity": HSC_BI_HH_IMMUNITY_NOTE,
  "hscb-hh-antibody": HSC_BI_HH_ANTIBODY_NOTE,
  "hscb-hh-diseases": HSC_BI_HH_DISEASES_NOTE,
  "hscb-hh-adolescence": HSC_BI_HH_ADOLESCENCE_NOTE,
  "hscb-hh-addiction": HSC_BI_HH_ADDICTION_NOTE,
  "hscb-hh-drugs": HSC_BI_HH_DRUGS_NOTE,
};

export const HSC_BI_HH_SLUGS = Object.keys(HSC_BI_HH_NOTES);
