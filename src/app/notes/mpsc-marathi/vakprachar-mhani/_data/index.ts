import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_VM_VAKPRACHAR_NOTE } from "./vakprachar";
import { MPM_VM_MHANI_NOTE } from "./mhani";

export { MPM_VM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/vakprachar-mhani/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-vm-` here and `mpmvm-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_VM_NOTES: Record<string, SubtopicNote> = {
  "mpm-vm-vakprachar": MPM_VM_VAKPRACHAR_NOTE,
  "mpm-vm-mhani": MPM_VM_MHANI_NOTE,
};

export const MPM_VM_SLUGS = Object.keys(MPM_VM_NOTES);
