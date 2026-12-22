import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_TW_RATES_NOTE } from "./rates";
import { RRB_TW_MANDAYS_NOTE } from "./mandays";
import { RRB_TW_ALTERNATE_NOTE } from "./alternate";
import { RRB_TW_PIPES_NOTE } from "./pipes";

export { RRB_TIME_WORK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/time-work/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-tw-` here and `rrbtw-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/time-work.ts). Order matches `subtopicOrder`.
 */
export const RRB_TIME_WORK_NOTES: Record<string, SubtopicNote> = {
  "rrb-tw-rates": RRB_TW_RATES_NOTE,
  "rrb-tw-mandays": RRB_TW_MANDAYS_NOTE,
  "rrb-tw-alternate": RRB_TW_ALTERNATE_NOTE,
  "rrb-tw-pipes": RRB_TW_PIPES_NOTE,
};

export const RRB_TIME_WORK_SLUGS = Object.keys(RRB_TIME_WORK_NOTES);
