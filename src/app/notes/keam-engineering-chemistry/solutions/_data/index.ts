import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_SN_CONC_NOTE } from "./conc";
import { KEC_SN_RAOULT_NOTE } from "./raoult";
import { KEC_SN_COLLIGATIVE_NOTE } from "./colligative";

export { KEC_SN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-sn-` here and `kecsn-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_SN_NOTES: Record<string, SubtopicNote> = {
  "kec-sn-conc": KEC_SN_CONC_NOTE,
  "kec-sn-raoult": KEC_SN_RAOULT_NOTE,
  "kec-sn-colligative": KEC_SN_COLLIGATIVE_NOTE,
};

export const KEC_SN_SLUGS = Object.keys(KEC_SN_NOTES);
