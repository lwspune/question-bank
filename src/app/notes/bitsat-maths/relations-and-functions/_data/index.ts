import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_RF_BASICS_NOTE } from "./basics";
import { BITM_RF_COMPOSE_NOTE } from "./compose";

export { BITM_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/relations-and-functions/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-rf-` here, `bitmrf-` on concepts.
 */
export const BITM_RF_NOTES: Record<string, SubtopicNote> = {
  "bitm-rf-basics": BITM_RF_BASICS_NOTE,
  "bitm-rf-compose": BITM_RF_COMPOSE_NOTE,
};

export const BITM_RF_SLUGS = Object.keys(BITM_RF_NOTES);
