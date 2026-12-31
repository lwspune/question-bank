import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_OR_RANKING_NOTE } from "./ranking";
import { BITR_OR_SEATING_NOTE } from "./seating";

export { BITR_OR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/ordering-and-arrangement/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-or-` here, `bitror-` on concepts.
 */
export const BITR_OR_NOTES: Record<string, SubtopicNote> = {
  "bitr-or-ranking": BITR_OR_RANKING_NOTE,
  "bitr-or-seating": BITR_OR_SEATING_NOTE,
};

export const BITR_OR_SLUGS = Object.keys(BITR_OR_NOTES);
