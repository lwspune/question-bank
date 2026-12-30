import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_AL_SHABDASHAKTI_NOTE } from "./shabdashakti";
import { MPM_AL_ALANKAR_NOTE } from "./alankar";

export { MPM_AL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/shabdashakti-alankar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-al-` here and `mpmal-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_AL_NOTES: Record<string, SubtopicNote> = {
  "mpm-al-shabdashakti": MPM_AL_SHABDASHAKTI_NOTE,
  "mpm-al-alankar": MPM_AL_ALANKAR_NOTE,
};

export const MPM_AL_SLUGS = Object.keys(MPM_AL_NOTES);
