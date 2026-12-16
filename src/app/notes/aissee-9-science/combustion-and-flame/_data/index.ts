import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CF_BURNING_NOTE } from "./burning";

export { AIS9_SCCOMBUSTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/combustion-and-flame/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-cf-` here and `ais9cf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/combustion-and-flame.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCCOMBUSTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-cf-burning": AIS9_CF_BURNING_NOTE,
};

export const AIS9_SCCOMBUSTION_SLUGS = Object.keys(AIS9_SCCOMBUSTION_NOTES);
