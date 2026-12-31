import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_AC_AC_NOTE } from "./ac";

export { BITP_AC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/alternating-current/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-ac-` here, `bitpac-` on concepts.
 */
export const BITP_AC_NOTES: Record<string, SubtopicNote> = {
  "bitp-ac-ac": BITP_AC_AC_NOTE,
};

export const BITP_AC_SLUGS = Object.keys(BITP_AC_NOTES);
