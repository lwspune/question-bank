import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_SY_PLASTICS_NOTE } from "./plastics";

export { RMS9_PLASTICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/synthetic-fibres-and-plastics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-sy-` here and `rms9sy-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/synthetic-fibres-and-plastics.ts). Order matches `subtopicOrder`.
 */
export const RMS9_PLASTICS_NOTES: Record<string, SubtopicNote> = {
  "rms9-sy-plastics": RMS9_SY_PLASTICS_NOTE,
};

export const RMS9_PLASTICS_SLUGS = Object.keys(RMS9_PLASTICS_NOTES);
