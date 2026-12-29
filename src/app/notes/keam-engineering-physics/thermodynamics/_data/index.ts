import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_TD_FIRST_NOTE } from "./first";
import { KEP_TD_PROCESSES_NOTE } from "./processes";
import { KEP_TD_CARNOT_NOTE } from "./carnot";

export { KEP_TD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/thermodynamics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-td-` here and `keptd-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_TD_NOTES: Record<string, SubtopicNote> = {
  "kep-td-first": KEP_TD_FIRST_NOTE,
  "kep-td-processes": KEP_TD_PROCESSES_NOTE,
  "kep-td-carnot": KEP_TD_CARNOT_NOTE,
};

export const KEP_TD_SLUGS = Object.keys(KEP_TD_NOTES);
