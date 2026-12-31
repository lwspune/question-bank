import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_WA_STATIONARY_NOTE } from "./stationary";
import { BITP_WA_TRAVELLING_NOTE } from "./travelling";

export { BITP_WA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/waves/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-wa-` here, `bitpwa-` on concepts.
 */
export const BITP_WA_NOTES: Record<string, SubtopicNote> = {
  "bitp-wa-stationary": BITP_WA_STATIONARY_NOTE,
  "bitp-wa-travelling": BITP_WA_TRAVELLING_NOTE,
};

export const BITP_WA_SLUGS = Object.keys(BITP_WA_NOTES);
