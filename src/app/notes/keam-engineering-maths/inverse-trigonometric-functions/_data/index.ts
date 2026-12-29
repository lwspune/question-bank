import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_IT_PRINCIPAL_NOTE } from "./principal";
import { KEM_IT_TRIANGLE_NOTE } from "./triangle";
import { KEM_IT_COMPLEMENT_NOTE } from "./complement";
import { KEM_IT_TANGENTS_NOTE } from "./tangents";

export { KEM_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-it-` here and `kemit-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_IT_NOTES: Record<string, SubtopicNote> = {
  "kem-it-principal": KEM_IT_PRINCIPAL_NOTE,
  "kem-it-triangle": KEM_IT_TRIANGLE_NOTE,
  "kem-it-complement": KEM_IT_COMPLEMENT_NOTE,
  "kem-it-tangents": KEM_IT_TANGENTS_NOTE,
};

export const KEM_IT_SLUGS = Object.keys(KEM_IT_NOTES);
