import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_PR_CHANCE_NOTE } from "./chance";

export { AIS9_MCPROBABILITY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/probability/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-pr-` here and `ais9pr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/probability.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCPROBABILITY_NOTES: Record<string, SubtopicNote> = {
  "ais9-pr-chance": AIS9_PR_CHANCE_NOTE,
};

export const AIS9_MCPROBABILITY_SLUGS = Object.keys(AIS9_MCPROBABILITY_NOTES);
