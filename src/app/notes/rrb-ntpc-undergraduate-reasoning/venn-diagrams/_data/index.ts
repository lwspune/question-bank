import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_RVD_COUNTING_NOTE } from "./counting";

export { RRU_VENN_DIAGRAMS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-reasoning/venn-diagrams/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-rvd-` here and `rrurvd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/venn-diagrams.ts). Order matches `subtopicOrder`.
 */
export const RRU_VENN_DIAGRAMS_NOTES: Record<string, SubtopicNote> = {
  "rru-rvd-counting": RRU_RVD_COUNTING_NOTE,
};

export const RRU_VENN_DIAGRAMS_SLUGS = Object.keys(RRU_VENN_DIAGRAMS_NOTES);
