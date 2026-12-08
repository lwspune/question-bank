import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_NV_MIRROR_NOTE } from "./mirror";
import { RMS6_NV_CUBES_NOTE } from "./cubes";
import { RMS6_NV_PATTERNS_NOTE } from "./patterns";

export { RMS6_NONVERBAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/non-verbal-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-nv-` here and `rms6nv-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/non-verbal-reasoning.ts). Order matches `subtopicOrder`.
 */
export const RMS6_NONVERBAL_NOTES: Record<string, SubtopicNote> = {
  "rms6-nv-mirror": RMS6_NV_MIRROR_NOTE,
  "rms6-nv-cubes": RMS6_NV_CUBES_NOTE,
  "rms6-nv-patterns": RMS6_NV_PATTERNS_NOTE,
};

export const RMS6_NONVERBAL_SLUGS = Object.keys(RMS6_NONVERBAL_NOTES);
