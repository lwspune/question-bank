import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_SH_EK_SHABD_NOTE } from "./ek-shabd";

export { MPM_SH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/shabdasamuhabaddal-ek-shabd/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-sh-` here and `mpmsh-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_SH_NOTES: Record<string, SubtopicNote> = {
  "mpm-sh-ek-shabd": MPM_SH_EK_SHABD_NOTE,
};

export const MPM_SH_SLUGS = Object.keys(MPM_SH_NOTES);
