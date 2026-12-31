import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_BR_RELATIONS_NOTE } from "./relations";
import { BITR_BR_DIRECTION_NOTE } from "./direction";

export { BITR_BR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/blood-relations-and-directions/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-br-` here, `bitrbr-` on concepts.
 */
export const BITR_BR_NOTES: Record<string, SubtopicNote> = {
  "bitr-br-relations": BITR_BR_RELATIONS_NOTE,
  "bitr-br-direction": BITR_BR_DIRECTION_NOTE,
};

export const BITR_BR_SLUGS = Object.keys(BITR_BR_NOTES);
