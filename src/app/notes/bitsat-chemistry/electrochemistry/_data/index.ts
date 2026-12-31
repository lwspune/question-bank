import type { SubtopicNote } from "@/app/notes/_types";
import { BITC_EC_CELLS_NOTE } from "./cells";
import { BITC_EC_ELECTROLYSIS_NOTE } from "./electrolysis";

export { BITC_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-chemistry/electrochemistry/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitc-ec-` here, `bitcec-` on concepts.
 */
export const BITC_EC_NOTES: Record<string, SubtopicNote> = {
  "bitc-ec-cells": BITC_EC_CELLS_NOTE,
  "bitc-ec-electrolysis": BITC_EC_ELECTROLYSIS_NOTE,
};

export const BITC_EC_SLUGS = Object.keys(BITC_EC_NOTES);
