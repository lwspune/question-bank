import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_BC_MEASURE_NOTE } from "./measure";
import { KCC_BC_MOLE_NOTE } from "./mole";

export { KCC_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/some-basic-concepts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-bc-` here and `kccbc-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_BC_NOTES: Record<string, SubtopicNote> = {
  "kcc-bc-measure": KCC_BC_MEASURE_NOTE,
  "kcc-bc-mole": KCC_BC_MOLE_NOTE,
};

export const KCC_BC_SLUGS = Object.keys(KCC_BC_NOTES);
