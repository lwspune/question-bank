import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_SA_ORBITS_NOTE } from "./orbits";
import { KCC_SA_WAVES_NOTE } from "./waves";

export { KCC_SA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/structure-of-atom/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-sa-` here and `kccsa-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_SA_NOTES: Record<string, SubtopicNote> = {
  "kcc-sa-orbits": KCC_SA_ORBITS_NOTE,
  "kcc-sa-waves": KCC_SA_WAVES_NOTE,
};

export const KCC_SA_SLUGS = Object.keys(KCC_SA_NOTES);
