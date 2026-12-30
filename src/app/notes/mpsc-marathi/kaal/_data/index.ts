import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_KL_KAAL_NOTE } from "./kaal";

export { MPM_KL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/kaal/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-kl-` here and `mpmkl-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_KL_NOTES: Record<string, SubtopicNote> = {
  "mpm-kl-kaal": MPM_KL_KAAL_NOTE,
};

export const MPM_KL_SLUGS = Object.keys(MPM_KL_NOTES);
