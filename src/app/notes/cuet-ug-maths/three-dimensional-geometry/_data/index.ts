import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_MA_TG_LINES_NOTE } from "./lines";

export { CUET_MA_TG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetm-tg-` here and `cuetmtg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/mathematics/three-dimensional-geometry.ts). Order matches `subtopicOrder`.
 */
export const CUET_MA_TG_NOTES: Record<string, SubtopicNote> = {
  "cuetm-tg-lines": CUET_MA_TG_LINES_NOTE,
};

export const CUET_MA_TG_SLUGS = Object.keys(CUET_MA_TG_NOTES);
