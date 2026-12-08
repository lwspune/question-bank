import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_CI_CIRCLE_NOTE } from "./circle";

export { RMS9_CIRCLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-ci-` here and `rms9ci-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/circles.ts). Order matches `subtopicOrder`.
 */
export const RMS9_CIRCLES_NOTES: Record<string, SubtopicNote> = {
  "rms9-ci-circle": RMS9_CI_CIRCLE_NOTE,
};

export const RMS9_CIRCLES_SLUGS = Object.keys(RMS9_CIRCLES_NOTES);
