import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_OP_ENVIRONMENT_NOTE } from "./environment";
import { HSC_BI_OP_ABIOTIC_NOTE } from "./abiotic";
import { HSC_BI_OP_ADAPTATION_NOTE } from "./adaptation";
import { HSC_BI_OP_POPULATION_NOTE } from "./population";
import { HSC_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { HSC_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-op-` here and `hscbop-` on concept slugs.
 *
 * 5 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "hscb-op-environment": HSC_BI_OP_ENVIRONMENT_NOTE,
  "hscb-op-abiotic": HSC_BI_OP_ABIOTIC_NOTE,
  "hscb-op-adaptation": HSC_BI_OP_ADAPTATION_NOTE,
  "hscb-op-population": HSC_BI_OP_POPULATION_NOTE,
  "hscb-op-interactions": HSC_BI_OP_INTERACTIONS_NOTE,
};

export const HSC_BI_OP_SLUGS = Object.keys(HSC_BI_OP_NOTES);
