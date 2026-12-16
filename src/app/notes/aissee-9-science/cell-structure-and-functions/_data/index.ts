import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CE_CELLS_NOTE } from "./cells";

export { AIS9_SCCELL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/cell-structure-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ce-` here and `ais9ce-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/cell-structure-and-functions.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCCELL_NOTES: Record<string, SubtopicNote> = {
  "ais9-ce-cells": AIS9_CE_CELLS_NOTE,
};

export const AIS9_SCCELL_SLUGS = Object.keys(AIS9_SCCELL_NOTES);
