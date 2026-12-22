import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_CI_CHORDS_NOTE } from "./chords";
import { CHSL_CI_TANGENTS_NOTE } from "./tangents";
import { CHSL_CI_ANGLES_NOTE } from "./angles";
import { CHSL_CI_COMMON_NOTE } from "./common";

export { CHSL_CIRCLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/circles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ci-` here and `chslci-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/circles.ts). Order matches `subtopicOrder`.
 */
export const CHSL_CIRCLES_NOTES: Record<string, SubtopicNote> = {
  "chsl-ci-chords": CHSL_CI_CHORDS_NOTE,
  "chsl-ci-tangents": CHSL_CI_TANGENTS_NOTE,
  "chsl-ci-angles": CHSL_CI_ANGLES_NOTE,
  "chsl-ci-common": CHSL_CI_COMMON_NOTE,
};

export const CHSL_CIRCLES_SLUGS = Object.keys(CHSL_CIRCLES_NOTES);
