import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_EC_CONDUCTANCE_NOTE } from "./conductance";
import { KCC_EC_CELLS_NOTE } from "./cells";
import { KCC_EC_ELECTROLYSIS_NOTE } from "./electrolysis";

export { KCC_EC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/electrochemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-ec-` here and `kccec-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_EC_NOTES: Record<string, SubtopicNote> = {
  "kcc-ec-conductance": KCC_EC_CONDUCTANCE_NOTE,
  "kcc-ec-cells": KCC_EC_CELLS_NOTE,
  "kcc-ec-electrolysis": KCC_EC_ELECTROLYSIS_NOTE,
};

export const KCC_EC_SLUGS = Object.keys(KCC_EC_NOTES);
