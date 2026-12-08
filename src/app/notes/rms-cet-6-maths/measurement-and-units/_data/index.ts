import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_MU_UNITS_NOTE } from "./units";
import { RMS6_MU_MONEY_NOTE } from "./money";
import { RMS6_MU_TIME_NOTE } from "./time";

export { RMS6_MEASUREMENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/measurement-and-units/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-mu-` here and `rms6mu-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/measurement-and-units.ts). Order matches `subtopicOrder`.
 */
export const RMS6_MEASUREMENT_NOTES: Record<string, SubtopicNote> = {
  "rms6-mu-units": RMS6_MU_UNITS_NOTE,
  "rms6-mu-money": RMS6_MU_MONEY_NOTE,
  "rms6-mu-time": RMS6_MU_TIME_NOTE,
};

export const RMS6_MEASUREMENT_SLUGS = Object.keys(RMS6_MEASUREMENT_NOTES);
