import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_ST_MEAN_NOTE } from "./mean";
import { KEM_ST_VARIANCE_NOTE } from "./variance";

export { KEM_ST_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/statistics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-st-` here and `kemst-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_ST_NOTES: Record<string, SubtopicNote> = {
  "kem-st-mean": KEM_ST_MEAN_NOTE,
  "kem-st-variance": KEM_ST_VARIANCE_NOTE,
};

export const KEM_ST_SLUGS = Object.keys(KEM_ST_NOTES);
