import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_NU_BODY_NOTE } from "./body";

export { RMS9_NUTRITION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/nutrition-respiration-and-the-human-body/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-nu-` here and `rms9nu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/nutrition-respiration-and-the-human-body.ts). Order matches `subtopicOrder`.
 */
export const RMS9_NUTRITION_NOTES: Record<string, SubtopicNote> = {
  "rms9-nu-body": RMS9_NU_BODY_NOTE,
};

export const RMS9_NUTRITION_SLUGS = Object.keys(RMS9_NUTRITION_NOTES);
