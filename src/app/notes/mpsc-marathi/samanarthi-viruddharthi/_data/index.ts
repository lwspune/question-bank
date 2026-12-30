import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_SV_SAMANARTHI_NOTE } from "./samanarthi";
import { MPM_SV_VIRUDDHARTHI_NOTE } from "./viruddharthi";
import { MPM_SV_ANEKARTHI_NOTE } from "./anekarthi";
import { MPM_SV_ARTH_NOTE } from "./arth";

export { MPM_SV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/samanarthi-viruddharthi/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-sv-` here and `mpmsv-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_SV_NOTES: Record<string, SubtopicNote> = {
  "mpm-sv-samanarthi": MPM_SV_SAMANARTHI_NOTE,
  "mpm-sv-viruddharthi": MPM_SV_VIRUDDHARTHI_NOTE,
  "mpm-sv-anekarthi": MPM_SV_ANEKARTHI_NOTE,
  "mpm-sv-arth": MPM_SV_ARTH_NOTE,
};

export const MPM_SV_SLUGS = Object.keys(MPM_SV_NOTES);
