import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_AV_SUM_NOTE } from "./sum";
import { RRB_AV_MISSING_NOTE } from "./missing";
import { RRB_AV_WEIGHTED_NOTE } from "./weighted";
import { RRB_AV_CONSECUTIVE_NOTE } from "./consecutive";

export { RRB_AVERAGES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/averages/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-av-` here and `rrbav-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/averages.ts). Order matches `subtopicOrder`.
 */
export const RRB_AVERAGES_NOTES: Record<string, SubtopicNote> = {
  "rrb-av-sum": RRB_AV_SUM_NOTE,
  "rrb-av-missing": RRB_AV_MISSING_NOTE,
  "rrb-av-weighted": RRB_AV_WEIGHTED_NOTE,
  "rrb-av-consecutive": RRB_AV_CONSECUTIVE_NOTE,
};

export const RRB_AVERAGES_SLUGS = Object.keys(RRB_AVERAGES_NOTES);
