import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_AM_MAKING_NOTE } from "./making";
import { KCC_AM_ANILINE_NOTE } from "./aniline";

export { KCC_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-am-` here and `kccam-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_AM_NOTES: Record<string, SubtopicNote> = {
  "kcc-am-making": KCC_AM_MAKING_NOTE,
  "kcc-am-aniline": KCC_AM_ANILINE_NOTE,
};

export const KCC_AM_SLUGS = Object.keys(KCC_AM_NOTES);
