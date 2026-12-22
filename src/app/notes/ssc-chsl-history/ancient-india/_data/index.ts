import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_HAN_EARLY_NOTE } from "./early";
import { CHSL_HAN_KINGDOMS_NOTE } from "./kingdoms";
import { CHSL_HAN_ART_NOTE } from "./art";

export { CHSL_ANCIENT_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-history/ancient-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-han-` here and `chslhan-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/ancient-india.ts). Order matches `subtopicOrder`.
 */
export const CHSL_ANCIENT_INDIA_NOTES: Record<string, SubtopicNote> = {
  "chsl-han-early": CHSL_HAN_EARLY_NOTE,
  "chsl-han-kingdoms": CHSL_HAN_KINGDOMS_NOTE,
  "chsl-han-art": CHSL_HAN_ART_NOTE,
};

export const CHSL_ANCIENT_INDIA_SLUGS = Object.keys(CHSL_ANCIENT_INDIA_NOTES);
