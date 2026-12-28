import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_II_SIMPLIFY_NOTE } from "./simplify";
import { KEM_II_TRIG_NOTE } from "./trig";
import { KEM_II_SUBSTITUTION_NOTE } from "./substitution";
import { KEM_II_LOGARITHM_NOTE } from "./logarithm";
import { KEM_II_CREATE_NOTE } from "./create";
import { KEM_II_STANDARD_NOTE } from "./standard";
import { KEM_II_PARTS_NOTE } from "./parts";
import { KEM_II_REVERSE_NOTE } from "./reverse";

export { KEM_II_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/indefinite-integration/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-ii-` here and `kemii-` on concept slugs.
 *
 * 8 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_II_NOTES: Record<string, SubtopicNote> = {
  "kem-ii-simplify": KEM_II_SIMPLIFY_NOTE,
  "kem-ii-trig": KEM_II_TRIG_NOTE,
  "kem-ii-substitution": KEM_II_SUBSTITUTION_NOTE,
  "kem-ii-logarithm": KEM_II_LOGARITHM_NOTE,
  "kem-ii-create": KEM_II_CREATE_NOTE,
  "kem-ii-standard": KEM_II_STANDARD_NOTE,
  "kem-ii-parts": KEM_II_PARTS_NOTE,
  "kem-ii-reverse": KEM_II_REVERSE_NOTE,
};

export const KEM_II_SLUGS = Object.keys(KEM_II_NOTES);
