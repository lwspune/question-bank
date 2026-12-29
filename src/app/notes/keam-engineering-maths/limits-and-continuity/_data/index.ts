import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_LC_ALGEBRAIC_NOTE } from "./algebraic";
import { KEM_LC_TRIG_NOTE } from "./trig";
import { KEM_LC_ONESIDED_NOTE } from "./onesided";
import { KEM_LC_CONTINUITY_NOTE } from "./continuity";
import { KEM_LC_DIFFERENTIABLE_NOTE } from "./differentiable";

export { KEM_LC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/limits-and-continuity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-lc-` here and `kemlc-` on concept slugs.
 *
 * 5 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_LC_NOTES: Record<string, SubtopicNote> = {
  "kem-lc-algebraic": KEM_LC_ALGEBRAIC_NOTE,
  "kem-lc-trig": KEM_LC_TRIG_NOTE,
  "kem-lc-onesided": KEM_LC_ONESIDED_NOTE,
  "kem-lc-continuity": KEM_LC_CONTINUITY_NOTE,
  "kem-lc-differentiable": KEM_LC_DIFFERENTIABLE_NOTE,
};

export const KEM_LC_SLUGS = Object.keys(KEM_LC_NOTES);
