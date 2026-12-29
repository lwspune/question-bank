import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_EQ_CONSTANT_NOTE } from "./constant";
import { KEC_EQ_SHIFT_NOTE } from "./shift";
import { KEC_EQ_ACID_NOTE } from "./acid";
import { KEC_EQ_IONIC_NOTE } from "./ionic";

export { KEC_EQ_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/equilibrium/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-eq-` here and `keceq-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_EQ_NOTES: Record<string, SubtopicNote> = {
  "kec-eq-constant": KEC_EQ_CONSTANT_NOTE,
  "kec-eq-shift": KEC_EQ_SHIFT_NOTE,
  "kec-eq-acid": KEC_EQ_ACID_NOTE,
  "kec-eq-ionic": KEC_EQ_IONIC_NOTE,
};

export const KEC_EQ_SLUGS = Object.keys(KEC_EQ_NOTES);
