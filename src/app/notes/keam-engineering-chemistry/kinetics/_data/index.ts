import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_CK_ORDER_NOTE } from "./order";
import { KEC_CK_FIRST_NOTE } from "./first";
import { KEC_CK_ARRHENIUS_NOTE } from "./arrhenius";

export { KEC_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-ck-` here and `kecck-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_CK_NOTES: Record<string, SubtopicNote> = {
  "kec-ck-order": KEC_CK_ORDER_NOTE,
  "kec-ck-first": KEC_CK_FIRST_NOTE,
  "kec-ck-arrhenius": KEC_CK_ARRHENIUS_NOTE,
};

export const KEC_CK_SLUGS = Object.keys(KEC_CK_NOTES);
