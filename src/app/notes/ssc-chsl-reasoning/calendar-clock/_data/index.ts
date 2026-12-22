import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RCC_CALENDAR_NOTE } from "./calendar";

export { CHSL_CALENDAR_CLOCK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/calendar-clock/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rcc-` here and `chslrcc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/calendar-clock.ts). Order matches `subtopicOrder`.
 */
export const CHSL_CALENDAR_CLOCK_NOTES: Record<string, SubtopicNote> = {
  "chsl-rcc-calendar": CHSL_RCC_CALENDAR_NOTE,
};

export const CHSL_CALENDAR_CLOCK_SLUGS = Object.keys(CHSL_CALENDAR_CLOCK_NOTES);
