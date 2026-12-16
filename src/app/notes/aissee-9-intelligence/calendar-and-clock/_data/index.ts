import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CA_DAYS_NOTE } from "./days";

export { AIS9_INCALENDAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/calendar-and-clock/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ca-` here and `ais9ca-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/calendar-and-clock.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INCALENDAR_NOTES: Record<string, SubtopicNote> = {
  "ais9-ca-days": AIS9_CA_DAYS_NOTE,
};

export const AIS9_INCALENDAR_SLUGS = Object.keys(AIS9_INCALENDAR_NOTES);
