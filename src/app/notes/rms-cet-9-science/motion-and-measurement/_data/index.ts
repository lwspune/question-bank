import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_MM_MOTION_NOTE } from "./motion";

export { RMS9_MOTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/motion-and-measurement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-mm-` here and `rms9mm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/motion-and-measurement.ts). Order matches `subtopicOrder`.
 */
export const RMS9_MOTION_NOTES: Record<string, SubtopicNote> = {
  "rms9-mm-motion": RMS9_MM_MOTION_NOTE,
};

export const RMS9_MOTION_SLUGS = Object.keys(RMS9_MOTION_NOTES);
