import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_TR_TRIANGLE_NOTE } from "./triangle";

export { RMS9_TRIANGLES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-tr-` here and `rms9tr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/triangles.ts). Order matches `subtopicOrder`.
 */
export const RMS9_TRIANGLES_NOTES: Record<string, SubtopicNote> = {
  "rms9-tr-triangle": RMS9_TR_TRIANGLE_NOTE,
};

export const RMS9_TRIANGLES_SLUGS = Object.keys(RMS9_TRIANGLES_NOTES);
