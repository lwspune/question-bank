import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_TE_INTERVAL_NOTE } from "./interval";
import { KEM_TE_CHANGE_NOTE } from "./change";

export { KEM_TE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/trigonometric-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-te-` here and `kemte-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_TE_NOTES: Record<string, SubtopicNote> = {
  "kem-te-interval": KEM_TE_INTERVAL_NOTE,
  "kem-te-change": KEM_TE_CHANGE_NOTE,
};

export const KEM_TE_SLUGS = Object.keys(KEM_TE_NOTES);
