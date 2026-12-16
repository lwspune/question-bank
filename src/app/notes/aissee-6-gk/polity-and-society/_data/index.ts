import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_PS_NATION_NOTE } from "./nation";

export { AIS6_POLITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-gk/polity-and-society/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-ps-` here and `ais6ps-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/polity-and-society.ts). Order matches `subtopicOrder`.
 */
export const AIS6_POLITY_NOTES: Record<string, SubtopicNote> = {
  "ais6-ps-nation": AIS6_PS_NATION_NOTE,
};

export const AIS6_POLITY_SLUGS = Object.keys(AIS6_POLITY_NOTES);
