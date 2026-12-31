import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_DN_PHOTOELECTRIC_NOTE } from "./photoelectric";
import { BITP_DN_MATTER_WAVES_NOTE } from "./matter-waves";

export { BITP_DN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/dual-nature/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-dn-` here, `bitpdn-` on concepts.
 */
export const BITP_DN_NOTES: Record<string, SubtopicNote> = {
  "bitp-dn-photoelectric": BITP_DN_PHOTOELECTRIC_NOTE,
  "bitp-dn-matter-waves": BITP_DN_MATTER_WAVES_NOTE,
};

export const BITP_DN_SLUGS = Object.keys(BITP_DN_NOTES);
