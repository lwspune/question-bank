import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_SC_DIODES_GATES_NOTE } from "./diodes-gates";
import { BITP_SC_BANDS_NOTE } from "./bands";

export { BITP_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/semiconductors/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-sc-` here, `bitpsc-` on concepts.
 */
export const BITP_SC_NOTES: Record<string, SubtopicNote> = {
  "bitp-sc-diodes-gates": BITP_SC_DIODES_GATES_NOTE,
  "bitp-sc-bands": BITP_SC_BANDS_NOTE,
};

export const BITP_SC_SLUGS = Object.keys(BITP_SC_NOTES);
