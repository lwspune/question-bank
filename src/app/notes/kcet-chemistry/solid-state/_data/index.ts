import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_SS_CELLS_NOTE } from "./cells";
import { KCC_SS_DEFECTS_NOTE } from "./defects";

export { KCC_SS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/solid-state/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-ss-` here and `kccss-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_SS_NOTES: Record<string, SubtopicNote> = {
  "kcc-ss-cells": KCC_SS_CELLS_NOTE,
  "kcc-ss-defects": KCC_SS_DEFECTS_NOTE,
};

export const KCC_SS_SLUGS = Object.keys(KCC_SS_NOTES);
