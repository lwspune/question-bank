import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_BHP_DIGESTION_NOTE } from "./digestion";
import { CHSL_BHP_BLOOD_NOTE } from "./blood";

export { CHSL_HUMAN_PHYSIOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-biology/human-physiology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-bhp-` here and `chslbhp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/human-physiology.ts). Order matches `subtopicOrder`.
 */
export const CHSL_HUMAN_PHYSIOLOGY_NOTES: Record<string, SubtopicNote> = {
  "chsl-bhp-digestion": CHSL_BHP_DIGESTION_NOTE,
  "chsl-bhp-blood": CHSL_BHP_BLOOD_NOTE,
};

export const CHSL_HUMAN_PHYSIOLOGY_SLUGS = Object.keys(CHSL_HUMAN_PHYSIOLOGY_NOTES);
