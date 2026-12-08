import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_PR_CHANCE_NOTE } from "./chance";

export { RMS9_PROBABILITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-pr-` here and `rms9pr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/probability.ts). Order matches `subtopicOrder`.
 */
export const RMS9_PROBABILITY_NOTES: Record<string, SubtopicNote> = {
  "rms9-pr-chance": RMS9_PR_CHANCE_NOTE,
};

export const RMS9_PROBABILITY_SLUGS = Object.keys(RMS9_PROBABILITY_NOTES);
