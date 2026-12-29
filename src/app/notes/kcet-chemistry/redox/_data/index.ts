import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_RD_NUMBER_NOTE } from "./number";
import { KCC_RD_REACTIONS_NOTE } from "./reactions";

export { KCC_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/redox/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-rd-` here and `kccrd-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_RD_NOTES: Record<string, SubtopicNote> = {
  "kcc-rd-number": KCC_RD_NUMBER_NOTE,
  "kcc-rd-reactions": KCC_RD_REACTIONS_NOTE,
};

export const KCC_RD_SLUGS = Object.keys(KCC_RD_NOTES);
