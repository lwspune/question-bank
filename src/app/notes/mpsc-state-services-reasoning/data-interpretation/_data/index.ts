import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_DI_TABLES_NOTE } from "./tables";

export { MPSCS_DATA_INTERPRETATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-reasoning/data-interpretation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-di-` here and `mpscsdi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/data-interpretation.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_DATA_INTERPRETATION_NOTES: Record<string, SubtopicNote> = {
  "mpscs-di-tables": MPSCS_DI_TABLES_NOTE,
};

export const MPSCS_DATA_INTERPRETATION_SLUGS = Object.keys(MPSCS_DATA_INTERPRETATION_NOTES);
