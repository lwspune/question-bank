import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_OG_NAMING_NOTE } from "./naming";
import { KEC_OG_EFFECTS_NOTE } from "./effects";
import { KEC_OG_ANALYSIS_NOTE } from "./analysis";

export { KEC_OG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/organic-basics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-og-` here and `kecog-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_OG_NOTES: Record<string, SubtopicNote> = {
  "kec-og-naming": KEC_OG_NAMING_NOTE,
  "kec-og-effects": KEC_OG_EFFECTS_NOTE,
  "kec-og-analysis": KEC_OG_ANALYSIS_NOTE,
};

export const KEC_OG_SLUGS = Object.keys(KEC_OG_NOTES);
