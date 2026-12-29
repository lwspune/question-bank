import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_OG_NAMES_NOTE } from "./names";
import { KCC_OG_PRINCIPLES_NOTE } from "./principles";
import { KCC_OG_ANALYSIS_NOTE } from "./analysis";

export { KCC_OG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/organic-basics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-og-` here and `kccog-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_OG_NOTES: Record<string, SubtopicNote> = {
  "kcc-og-names": KCC_OG_NAMES_NOTE,
  "kcc-og-principles": KCC_OG_PRINCIPLES_NOTE,
  "kcc-og-analysis": KCC_OG_ANALYSIS_NOTE,
};

export const KCC_OG_SLUGS = Object.keys(KCC_OG_NOTES);
