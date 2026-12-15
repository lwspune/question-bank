import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_AK_CARBONYL_NOTE } from "./carbonyl";
import { CUET_CH_AK_REACTIONS_NOTE } from "./reactions";
import { CUET_CH_AK_ACIDS_NOTE } from "./acids";

export { CUET_CH_AK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/aldehydes-ketones-and-carboxylic-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-ak-` here and `cuetcak-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/aldehydes-ketones-and-carboxylic-acids.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_AK_NOTES: Record<string, SubtopicNote> = {
  "cuetc-ak-carbonyl": CUET_CH_AK_CARBONYL_NOTE,
  "cuetc-ak-reactions": CUET_CH_AK_REACTIONS_NOTE,
  "cuetc-ak-acids": CUET_CH_AK_ACIDS_NOTE,
};

export const CUET_CH_AK_SLUGS = Object.keys(CUET_CH_AK_NOTES);
