import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_SY_STATEMENTS_NOTE } from "./statements";
import { BITR_SY_SYLLOGISM_NOTE } from "./syllogism";

export { BITR_SY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/syllogisms-and-conclusions/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-sy-` here, `bitrsy-` on concepts.
 */
export const BITR_SY_NOTES: Record<string, SubtopicNote> = {
  "bitr-sy-statements": BITR_SY_STATEMENTS_NOTE,
  "bitr-sy-syllogism": BITR_SY_SYLLOGISM_NOTE,
};

export const BITR_SY_SLUGS = Object.keys(BITR_SY_NOTES);
