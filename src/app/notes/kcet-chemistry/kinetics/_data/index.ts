import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_CK_RATE_NOTE } from "./rate";
import { KCC_CK_FIRST_NOTE } from "./first";
import { KCC_CK_ACTIVATION_NOTE } from "./activation";

export { KCC_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-ck-` here and `kccck-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_CK_NOTES: Record<string, SubtopicNote> = {
  "kcc-ck-rate": KCC_CK_RATE_NOTE,
  "kcc-ck-first": KCC_CK_FIRST_NOTE,
  "kcc-ck-activation": KCC_CK_ACTIVATION_NOTE,
};

export const KCC_CK_SLUGS = Object.keys(KCC_CK_NOTES);
