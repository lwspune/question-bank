import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_CE_CIRCUITS_NOTE } from "./circuits";
import { BITP_CE_RESISTANCE_NOTE } from "./resistance";

export { BITP_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/current-electricity/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-ce-` here, `bitpce-` on concepts.
 */
export const BITP_CE_NOTES: Record<string, SubtopicNote> = {
  "bitp-ce-circuits": BITP_CE_CIRCUITS_NOTE,
  "bitp-ce-resistance": BITP_CE_RESISTANCE_NOTE,
};

export const BITP_CE_SLUGS = Object.keys(BITP_CE_NOTES);
