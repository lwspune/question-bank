import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_CAB_REACTIONS_NOTE } from "./reactions";

export { RRU_ACIDS_BASES_SALTS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-chemistry/acids-bases-salts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-cab-` here and `rrucab-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/acids-bases-salts.ts). Order matches `subtopicOrder`.
 */
export const RRU_ACIDS_BASES_SALTS_NOTES: Record<string, SubtopicNote> = {
  "rru-cab-reactions": RRU_CAB_REACTIONS_NOTE,
};

export const RRU_ACIDS_BASES_SALTS_SLUGS = Object.keys(RRU_ACIDS_BASES_SALTS_NOTES);
