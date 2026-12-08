import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_VL_SOLIDS_NOTE } from "./solids";

export { RMS6_VOLUME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/volume/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-vl-` here and `rms6vl-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/volume.ts). Order matches `subtopicOrder`.
 */
export const RMS6_VOLUME_NOTES: Record<string, SubtopicNote> = {
  "rms6-vl-solids": RMS6_VL_SOLIDS_NOTE,
};

export const RMS6_VOLUME_SLUGS = Object.keys(RMS6_VOLUME_NOTES);
