import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_PT_SIZE_NOTE } from "./size";
import { KEC_PT_ENERGY_NOTE } from "./energy";
import { KEC_PT_CHARACTER_NOTE } from "./character";

export { KEC_PT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/periodicity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-pt-` here and `kecpt-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_PT_NOTES: Record<string, SubtopicNote> = {
  "kec-pt-size": KEC_PT_SIZE_NOTE,
  "kec-pt-energy": KEC_PT_ENERGY_NOTE,
  "kec-pt-character": KEC_PT_CHARACTER_NOTE,
};

export const KEC_PT_SLUGS = Object.keys(KEC_PT_NOTES);
