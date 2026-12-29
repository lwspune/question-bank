import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_EC_CELLS_NOTE } from "./cells";
import { KEC_EC_CONDUCTANCE_NOTE } from "./conductance";
import { KEC_EC_ELECTROLYSIS_NOTE } from "./electrolysis";

export { KEC_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-ec-` here and `kecec-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_EC_NOTES: Record<string, SubtopicNote> = {
  "kec-ec-cells": KEC_EC_CELLS_NOTE,
  "kec-ec-conductance": KEC_EC_CONDUCTANCE_NOTE,
  "kec-ec-electrolysis": KEC_EC_ELECTROLYSIS_NOTE,
};

export const KEC_EC_SLUGS = Object.keys(KEC_EC_NOTES);
