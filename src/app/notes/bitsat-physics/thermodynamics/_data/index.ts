import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_TD_FIRST_LAW_NOTE } from "./first-law";
import { BITP_TD_CARNOT_NOTE } from "./carnot";

export { BITP_TD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/thermodynamics/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-td-` here, `bitptd-` on concepts.
 */
export const BITP_TD_NOTES: Record<string, SubtopicNote> = {
  "bitp-td-first-law": BITP_TD_FIRST_LAW_NOTE,
  "bitp-td-carnot": BITP_TD_CARNOT_NOTE,
};

export const BITP_TD_SLUGS = Object.keys(BITP_TD_NOTES);
