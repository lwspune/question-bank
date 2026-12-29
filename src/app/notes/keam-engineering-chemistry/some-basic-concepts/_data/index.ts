import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_PC_MOLES_NOTE } from "./moles";
import { KEC_PC_EMPIRICAL_NOTE } from "./empirical";
import { KEC_PC_CONC_NOTE } from "./conc";

export { KEC_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/some-basic-concepts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-pc-` here and `kecpc-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_PC_NOTES: Record<string, SubtopicNote> = {
  "kec-pc-moles": KEC_PC_MOLES_NOTE,
  "kec-pc-empirical": KEC_PC_EMPIRICAL_NOTE,
  "kec-pc-conc": KEC_PC_CONC_NOTE,
};

export const KEC_PC_SLUGS = Object.keys(KEC_PC_NOTES);
