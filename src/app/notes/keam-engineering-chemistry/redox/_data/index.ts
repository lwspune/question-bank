import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_RD_NUMBER_NOTE } from "./number";
import { KEC_RD_BALANCE_NOTE } from "./balance";

export { KEC_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/redox/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-rd-` here and `kecrd-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_RD_NOTES: Record<string, SubtopicNote> = {
  "kec-rd-number": KEC_RD_NUMBER_NOTE,
  "kec-rd-balance": KEC_RD_BALANCE_NOTE,
};

export const KEC_RD_SLUGS = Object.keys(KEC_RD_NOTES);
