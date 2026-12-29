import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_SU_ADSORPTION_NOTE } from "./adsorption";
import { KCC_SU_COLLOIDS_NOTE } from "./colloids";

export { KCC_SU_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/surface-chemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-su-` here and `kccsu-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_SU_NOTES: Record<string, SubtopicNote> = {
  "kcc-su-adsorption": KCC_SU_ADSORPTION_NOTE,
  "kcc-su-colloids": KCC_SU_COLLOIDS_NOTE,
};

export const KCC_SU_SLUGS = Object.keys(KCC_SU_NOTES);
