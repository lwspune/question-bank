import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RBR_CHAINS_NOTE } from "./chains";

export { CHSL_BLOOD_RELATIONS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-reasoning/blood-relations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-rbr-` here and `chslrbr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/blood-relations.ts). Order matches `subtopicOrder`.
 */
export const CHSL_BLOOD_RELATIONS_NOTES: Record<string, SubtopicNote> = {
  "chsl-rbr-chains": CHSL_RBR_CHAINS_NOTE,
};

export const CHSL_BLOOD_RELATIONS_SLUGS = Object.keys(CHSL_BLOOD_RELATIONS_NOTES);
