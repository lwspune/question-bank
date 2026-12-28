import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_DI_EVALUATE_NOTE } from "./evaluate";
import { KEM_DI_PIECES_NOTE } from "./pieces";
import { KEM_DI_SYMMETRY_NOTE } from "./symmetry";
import { KEM_DI_REPLACE_NOTE } from "./replace";

export { KEM_DI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/definite-integration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-di-` here and `kemdi-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_DI_NOTES: Record<string, SubtopicNote> = {
  "kem-di-evaluate": KEM_DI_EVALUATE_NOTE,
  "kem-di-pieces": KEM_DI_PIECES_NOTE,
  "kem-di-symmetry": KEM_DI_SYMMETRY_NOTE,
  "kem-di-replace": KEM_DI_REPLACE_NOTE,
};

export const KEM_DI_SLUGS = Object.keys(KEM_DI_NOTES);
