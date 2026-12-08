import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_CC_CALENDAR_NOTE } from "./calendar";
import { RMS6_CC_CLOCK_NOTE } from "./clock";

export { RMS6_CALENDAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-intelligence/calendar-and-clock/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-cc-` here and `rms6cc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/calendar-and-clock.ts). Order matches `subtopicOrder`.
 */
export const RMS6_CALENDAR_NOTES: Record<string, SubtopicNote> = {
  "rms6-cc-calendar": RMS6_CC_CALENDAR_NOTE,
  "rms6-cc-clock": RMS6_CC_CLOCK_NOTE,
};

export const RMS6_CALENDAR_SLUGS = Object.keys(RMS6_CALENDAR_NOTES);
