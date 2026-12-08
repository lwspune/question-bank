import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_GA_AWARDS_NOTE } from "./awards";
import { RMS6_GA_SPORTS_NOTE } from "./sports";
import { RMS6_GA_DAYS_NOTE } from "./days";
import { RMS6_GA_UNITS_NOTE } from "./units";

export { RMS6_AWARENESS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-gk/general-awareness/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-ga-` here and `rms6ga-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/general-awareness.ts). Order matches `subtopicOrder`.
 */
export const RMS6_AWARENESS_NOTES: Record<string, SubtopicNote> = {
  "rms6-ga-awards": RMS6_GA_AWARDS_NOTE,
  "rms6-ga-sports": RMS6_GA_SPORTS_NOTE,
  "rms6-ga-days": RMS6_GA_DAYS_NOTE,
  "rms6-ga-units": RMS6_GA_UNITS_NOTE,
};

export const RMS6_AWARENESS_SLUGS = Object.keys(RMS6_AWARENESS_NOTES);
