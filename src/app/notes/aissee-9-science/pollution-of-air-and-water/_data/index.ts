import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_PO_AIR_NOTE } from "./air";

export { AIS9_SCPOLLUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/pollution-of-air-and-water/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-po-` here and `ais9po-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/pollution-of-air-and-water.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCPOLLUTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-po-air": AIS9_PO_AIR_NOTE,
};

export const AIS9_SCPOLLUTION_SLUGS = Object.keys(AIS9_SCPOLLUTION_NOTES);
