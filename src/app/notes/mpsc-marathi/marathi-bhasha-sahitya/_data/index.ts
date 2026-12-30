import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_BS_BHASHA_NOTE } from "./bhasha";

export { MPM_BS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/marathi-bhasha-sahitya/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-bs-` here and `mpmbs-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_BS_NOTES: Record<string, SubtopicNote> = {
  "mpm-bs-bhasha": MPM_BS_BHASHA_NOTE,
};

export const MPM_BS_SLUGS = Object.keys(MPM_BS_NOTES);
