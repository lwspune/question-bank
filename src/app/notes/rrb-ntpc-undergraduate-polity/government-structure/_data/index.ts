import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_PGS_UNION_NOTE } from "./union";
import { RRU_PGS_PARLIAMENT_NOTE } from "./parliament";
import { RRU_PGS_COURTS_NOTE } from "./courts";
import { RRU_PGS_STATES_NOTE } from "./states";
import { RRU_PGS_ACTS_NOTE } from "./acts";

export { RRU_GOVERNMENT_STRUCTURE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-polity/government-structure/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-pgs-` here and `rrupgs-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/government-structure.ts). Order matches `subtopicOrder`.
 */
export const RRU_GOVERNMENT_STRUCTURE_NOTES: Record<string, SubtopicNote> = {
  "rru-pgs-union": RRU_PGS_UNION_NOTE,
  "rru-pgs-parliament": RRU_PGS_PARLIAMENT_NOTE,
  "rru-pgs-courts": RRU_PGS_COURTS_NOTE,
  "rru-pgs-states": RRU_PGS_STATES_NOTE,
  "rru-pgs-acts": RRU_PGS_ACTS_NOTE,
};

export const RRU_GOVERNMENT_STRUCTURE_SLUGS = Object.keys(RRU_GOVERNMENT_STRUCTURE_NOTES);
