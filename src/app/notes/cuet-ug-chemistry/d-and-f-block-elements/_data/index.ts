import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_DF_TRANSITION_NOTE } from "./transition";
import { CUET_CH_DF_COMPOUNDS_NOTE } from "./compounds";
import { CUET_CH_DF_F_BLOCK_NOTE } from "./f-block";

export { CUET_CH_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/d-and-f-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-df-` here and `cuetcdf-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/d-and-f-block-elements.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_DF_NOTES: Record<string, SubtopicNote> = {
  "cuetc-df-transition": CUET_CH_DF_TRANSITION_NOTE,
  "cuetc-df-compounds": CUET_CH_DF_COMPOUNDS_NOTE,
  "cuetc-df-f-block": CUET_CH_DF_F_BLOCK_NOTE,
};

export const CUET_CH_DF_SLUGS = Object.keys(CUET_CH_DF_NOTES);
