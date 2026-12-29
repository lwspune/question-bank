import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_PT_PLACE_NOTE } from "./place";
import { KCC_PT_IONISATION_NOTE } from "./ionisation";

export { KCC_PT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/periodicity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-pt-` here and `kccpt-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_PT_NOTES: Record<string, SubtopicNote> = {
  "kcc-pt-place": KCC_PT_PLACE_NOTE,
  "kcc-pt-ionisation": KCC_PT_IONISATION_NOTE,
};

export const KCC_PT_SLUGS = Object.keys(KCC_PT_NOTES);
