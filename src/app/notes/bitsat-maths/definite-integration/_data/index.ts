import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_DI_EVALUATE_NOTE } from "./evaluate";
import { BITM_DI_PROPERTIES_NOTE } from "./properties";

export { BITM_DI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/definite-integration/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-di-` here, `bitmdi-` on concepts.
 */
export const BITM_DI_NOTES: Record<string, SubtopicNote> = {
  "bitm-di-evaluate": BITM_DI_EVALUATE_NOTE,
  "bitm-di-properties": BITM_DI_PROPERTIES_NOTE,
};

export const BITM_DI_SLUGS = Object.keys(BITM_DI_NOTES);
