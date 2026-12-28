import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_LI_LINEAR_NOTE } from "./linear";
import { KEM_LI_MODULUS_NOTE } from "./modulus";
import { KEM_LI_SIGN_NOTE } from "./sign";

export { KEM_LI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/linear-inequalities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-li-` here and `kemli-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_LI_NOTES: Record<string, SubtopicNote> = {
  "kem-li-linear": KEM_LI_LINEAR_NOTE,
  "kem-li-modulus": KEM_LI_MODULUS_NOTE,
  "kem-li-sign": KEM_LI_SIGN_NOTE,
};

export const KEM_LI_SLUGS = Object.keys(KEM_LI_NOTES);
