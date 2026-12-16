import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_GA_INVENTIONS_NOTE } from "./inventions";
import { AIS6_GA_BOOKS_NOTE } from "./books";
import { AIS6_GA_SPORTS_NOTE } from "./sports";
import { AIS6_GA_DEFENCE_NOTE } from "./defence";

export { AIS6_GENERAL_AWARENESS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-gk/general-awareness/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-ga-` here and `ais6ga-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/general-awareness.ts). Order matches `subtopicOrder`.
 */
export const AIS6_GENERAL_AWARENESS_NOTES: Record<string, SubtopicNote> = {
  "ais6-ga-inventions": AIS6_GA_INVENTIONS_NOTE,
  "ais6-ga-books": AIS6_GA_BOOKS_NOTE,
  "ais6-ga-sports": AIS6_GA_SPORTS_NOTE,
  "ais6-ga-defence": AIS6_GA_DEFENCE_NOTE,
};

export const AIS6_GENERAL_AWARENESS_SLUGS = Object.keys(AIS6_GENERAL_AWARENESS_NOTES);
