import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_AL_PR_EVENTS_NOTE } from "./events";
import { SSC_AL_PR_PROBABILITY_NOTE } from "./probability";

export { SSC_AL_PR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-algebra/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssa-pr-` here and `ssapr-` on concept slugs.
 *
 * 2 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_AL_PR_NOTES: Record<string, SubtopicNote> = {
  "ssa-pr-events": SSC_AL_PR_EVENTS_NOTE,
  "ssa-pr-probability": SSC_AL_PR_PROBABILITY_NOTE,
};

export const SSC_AL_PR_SLUGS = Object.keys(SSC_AL_PR_NOTES);
