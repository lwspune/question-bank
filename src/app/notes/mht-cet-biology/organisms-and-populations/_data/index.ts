import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_OP_ENVIRONMENT_NOTE } from "./environment";
import { CET_BI_OP_ABIOTIC_NOTE } from "./abiotic";
import { CET_BI_OP_ADAPTATION_NOTE } from "./adaptation";
import { CET_BI_OP_POPULATION_NOTE } from "./population";
import { CET_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { CET_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-op-` here and `cetbop-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "cetb-op-environment": CET_BI_OP_ENVIRONMENT_NOTE,
  "cetb-op-abiotic": CET_BI_OP_ABIOTIC_NOTE,
  "cetb-op-adaptation": CET_BI_OP_ADAPTATION_NOTE,
  "cetb-op-population": CET_BI_OP_POPULATION_NOTE,
  "cetb-op-interactions": CET_BI_OP_INTERACTIONS_NOTE,
};

export const CET_BI_OP_SLUGS = Object.keys(CET_BI_OP_NOTES);
