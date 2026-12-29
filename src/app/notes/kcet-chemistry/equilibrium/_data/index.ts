import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_EQ_CONSTANT_NOTE } from "./constant";
import { KCC_EQ_SHIFT_NOTE } from "./shift";
import { KCC_EQ_IONIC_NOTE } from "./ionic";

export { KCC_EQ_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/equilibrium/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-eq-` here and `kcceq-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_EQ_NOTES: Record<string, SubtopicNote> = {
  "kcc-eq-constant": KCC_EQ_CONSTANT_NOTE,
  "kcc-eq-shift": KCC_EQ_SHIFT_NOTE,
  "kcc-eq-ionic": KCC_EQ_IONIC_NOTE,
};

export const KCC_EQ_SLUGS = Object.keys(KCC_EQ_NOTES);
