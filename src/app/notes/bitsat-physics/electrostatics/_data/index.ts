import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_ES_FIELD_NOTE } from "./field";
import { BITP_ES_POTENTIAL_NOTE } from "./potential";

export { BITP_ES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/electrostatics/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-es-` here, `bitpes-` on concepts.
 */
export const BITP_ES_NOTES: Record<string, SubtopicNote> = {
  "bitp-es-field": BITP_ES_FIELD_NOTE,
  "bitp-es-potential": BITP_ES_POTENTIAL_NOTE,
};

export const BITP_ES_SLUGS = Object.keys(BITP_ES_NOTES);
