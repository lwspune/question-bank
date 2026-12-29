import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_PC_SYMBOLS_NOTE } from "./symbols";
import { KEM_PC_NUMBERS_NOTE } from "./numbers";
import { KEM_PC_ARRANGE_NOTE } from "./arrange";
import { KEM_PC_SELECT_NOTE } from "./select";

export { KEM_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/permutations-and-combinations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-pc-` here and `kempc-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_PC_NOTES: Record<string, SubtopicNote> = {
  "kem-pc-symbols": KEM_PC_SYMBOLS_NOTE,
  "kem-pc-numbers": KEM_PC_NUMBERS_NOTE,
  "kem-pc-arrange": KEM_PC_ARRANGE_NOTE,
  "kem-pc-select": KEM_PC_SELECT_NOTE,
};

export const KEM_PC_SLUGS = Object.keys(KEM_PC_NOTES);
