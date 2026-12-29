import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_CT_FIRST_NOTE } from "./first";
import { KEC_CT_HESS_NOTE } from "./hess";
import { KEC_CT_GIBBS_NOTE } from "./gibbs";

export { KEC_CT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/thermodynamics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-ct-` here and `kecct-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_CT_NOTES: Record<string, SubtopicNote> = {
  "kec-ct-first": KEC_CT_FIRST_NOTE,
  "kec-ct-hess": KEC_CT_HESS_NOTE,
  "kec-ct-gibbs": KEC_CT_GIBBS_NOTE,
};

export const KEC_CT_SLUGS = Object.keys(KEC_CT_NOTES);
