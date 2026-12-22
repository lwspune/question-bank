import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_TW_JOINING_NOTE } from "./joining";
import { RRU_TW_MANDAYS_NOTE } from "./mandays";
import { RRU_TW_PIPES_NOTE } from "./pipes";
import { RRU_TW_PHASES_NOTE } from "./phases";

export { RRU_TIME_WORK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/time-work/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-tw-` here and `rrutw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/time-work.ts). Order matches `subtopicOrder`.
 */
export const RRU_TIME_WORK_NOTES: Record<string, SubtopicNote> = {
  "rru-tw-joining": RRU_TW_JOINING_NOTE,
  "rru-tw-mandays": RRU_TW_MANDAYS_NOTE,
  "rru-tw-pipes": RRU_TW_PIPES_NOTE,
  "rru-tw-phases": RRU_TW_PHASES_NOTE,
};

export const RRU_TIME_WORK_SLUGS = Object.keys(RRU_TIME_WORK_NOTES);
