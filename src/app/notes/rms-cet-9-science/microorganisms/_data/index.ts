import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_MI_MICROBES_NOTE } from "./microbes";

export { RMS9_MICROBES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/microorganisms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-mi-` here and `rms9mi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/microorganisms.ts). Order matches `subtopicOrder`.
 */
export const RMS9_MICROBES_NOTES: Record<string, SubtopicNote> = {
  "rms9-mi-microbes": RMS9_MI_MICROBES_NOTE,
};

export const RMS9_MICROBES_SLUGS = Object.keys(RMS9_MICROBES_NOTES);
