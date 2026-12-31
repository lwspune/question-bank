import type { SubtopicNote } from "@/app/notes/_types";
import { BITP_GR_G_NOTE } from "./g";
import { BITP_GR_SATELLITES_NOTE } from "./satellites";

export { BITP_GR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-physics/gravitation/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitp-gr-` here, `bitpgr-` on concepts.
 */
export const BITP_GR_NOTES: Record<string, SubtopicNote> = {
  "bitp-gr-g": BITP_GR_G_NOTE,
  "bitp-gr-satellites": BITP_GR_SATELLITES_NOTE,
};

export const BITP_GR_SLUGS = Object.keys(BITP_GR_NOTES);
