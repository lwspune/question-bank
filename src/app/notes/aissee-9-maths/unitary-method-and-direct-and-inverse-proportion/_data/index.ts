import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_UM_PROPORTION_NOTE } from "./proportion";

export { AIS9_MCPROPORTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/unitary-method-and-direct-and-inverse-proportion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-um-` here and `ais9um-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/unitary-method-and-direct-and-inverse-proportion.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCPROPORTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-um-proportion": AIS9_UM_PROPORTION_NOTE,
};

export const AIS9_MCPROPORTION_SLUGS = Object.keys(AIS9_MCPROPORTION_NOTES);
