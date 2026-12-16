import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_MA_SYMBOLS_NOTE } from "./symbols";
import { AIS9_MA_GRIDS_NOTE } from "./grids";
import { AIS9_MA_FIGURES_NOTE } from "./figures";

export { AIS9_INMATHOPS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-intelligence/mathematical-operations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ma-` here and `ais9ma-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/mathematical-operations.ts). Order matches `subtopicOrder`.
 */
export const AIS9_INMATHOPS_NOTES: Record<string, SubtopicNote> = {
  "ais9-ma-symbols": AIS9_MA_SYMBOLS_NOTE,
  "ais9-ma-grids": AIS9_MA_GRIDS_NOTE,
  "ais9-ma-figures": AIS9_MA_FIGURES_NOTE,
};

export const AIS9_INMATHOPS_SLUGS = Object.keys(AIS9_INMATHOPS_NOTES);
