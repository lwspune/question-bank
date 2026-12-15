import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_AM_BASICITY_NOTE } from "./basicity";
import { CUET_CH_AM_REACTIONS_NOTE } from "./reactions";

export { CUET_CH_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-am-` here and `cuetcam-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/amines.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_AM_NOTES: Record<string, SubtopicNote> = {
  "cuetc-am-basicity": CUET_CH_AM_BASICITY_NOTE,
  "cuetc-am-reactions": CUET_CH_AM_REACTIONS_NOTE,
};

export const CUET_CH_AM_SLUGS = Object.keys(CUET_CH_AM_NOTES);
