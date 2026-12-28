import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_CN_ALGEBRA_NOTE } from "./algebra";
import { KEM_CN_POWERS_NOTE } from "./powers";
import { KEM_CN_MODULUS_NOTE } from "./modulus";
import { KEM_CN_PLANE_NOTE } from "./plane";

export { KEM_CN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/complex-numbers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-cn-` here and `kemcn-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_CN_NOTES: Record<string, SubtopicNote> = {
  "kem-cn-algebra": KEM_CN_ALGEBRA_NOTE,
  "kem-cn-powers": KEM_CN_POWERS_NOTE,
  "kem-cn-modulus": KEM_CN_MODULUS_NOTE,
  "kem-cn-plane": KEM_CN_PLANE_NOTE,
};

export const KEM_CN_SLUGS = Object.keys(KEM_CN_NOTES);
