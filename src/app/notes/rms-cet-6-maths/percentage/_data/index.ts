import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_PC_OF_NOTE } from "./of";
import { RMS6_PC_WHOLE_NOTE } from "./whole";

export { RMS6_PERCENTAGE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/percentage/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-pc-` here and `rms6pc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/percentage.ts). Order matches `subtopicOrder`.
 */
export const RMS6_PERCENTAGE_NOTES: Record<string, SubtopicNote> = {
  "rms6-pc-of": RMS6_PC_OF_NOTE,
  "rms6-pc-whole": RMS6_PC_WHOLE_NOTE,
};

export const RMS6_PERCENTAGE_SLUGS = Object.keys(RMS6_PERCENTAGE_NOTES);
