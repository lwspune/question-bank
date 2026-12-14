import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_CH_EC_CELLS_NOTE } from "./cells";
import { CUET_CH_EC_ELECTROLYSIS_NOTE } from "./electrolysis";
import { CUET_CH_EC_BATTERIES_NOTE } from "./batteries";

export { CUET_CH_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetc-ec-` here and `cuetcec-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/chemistry/electrochemistry.ts). Order matches `subtopicOrder`.
 */
export const CUET_CH_EC_NOTES: Record<string, SubtopicNote> = {
  "cuetc-ec-cells": CUET_CH_EC_CELLS_NOTE,
  "cuetc-ec-electrolysis": CUET_CH_EC_ELECTROLYSIS_NOTE,
  "cuetc-ec-batteries": CUET_CH_EC_BATTERIES_NOTE,
};

export const CUET_CH_EC_SLUGS = Object.keys(CUET_CH_EC_NOTES);
