import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_PGS_LEGISLATURE_NOTE } from "./legislature";
import { RRB_PGS_EXECUTIVE_NOTE } from "./executive";
import { RRB_PGS_COURTS_NOTE } from "./courts";
import { RRB_PGS_BODIES_NOTE } from "./bodies";

export { RRB_GOVERNMENT_STRUCTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-polity/government-structure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-pgs-` here and `rrbpgs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/government-structure.ts). Order matches `subtopicOrder`.
 */
export const RRB_GOVERNMENT_STRUCTURE_NOTES: Record<string, SubtopicNote> = {
  "rrb-pgs-legislature": RRB_PGS_LEGISLATURE_NOTE,
  "rrb-pgs-executive": RRB_PGS_EXECUTIVE_NOTE,
  "rrb-pgs-courts": RRB_PGS_COURTS_NOTE,
  "rrb-pgs-bodies": RRB_PGS_BODIES_NOTE,
};

export const RRB_GOVERNMENT_STRUCTURE_SLUGS = Object.keys(RRB_GOVERNMENT_STRUCTURE_NOTES);
