import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_PCO_MAKING_NOTE } from "./making";
import { RRB_PCO_CITIZENSHIP_NOTE } from "./citizenship";
import { RRB_PCO_TERRITORIES_NOTE } from "./territories";
import { RRB_PCO_RELATIONS_NOTE } from "./relations";
import { RRB_PCO_AMENDMENTS_NOTE } from "./amendments";

export { RRB_CONSTITUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-polity/constitution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-pco-` here and `rrbpco-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/constitution.ts). Order matches `subtopicOrder`.
 */
export const RRB_CONSTITUTION_NOTES: Record<string, SubtopicNote> = {
  "rrb-pco-making": RRB_PCO_MAKING_NOTE,
  "rrb-pco-citizenship": RRB_PCO_CITIZENSHIP_NOTE,
  "rrb-pco-territories": RRB_PCO_TERRITORIES_NOTE,
  "rrb-pco-relations": RRB_PCO_RELATIONS_NOTE,
  "rrb-pco-amendments": RRB_PCO_AMENDMENTS_NOTE,
};

export const RRB_CONSTITUTION_SLUGS = Object.keys(RRB_CONSTITUTION_NOTES);
