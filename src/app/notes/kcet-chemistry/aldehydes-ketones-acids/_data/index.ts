import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_AD_CARBONYL_NOTE } from "./carbonyl";
import { KCC_AD_ACIDS_NOTE } from "./acids";

export { KCC_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/aldehydes-ketones-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-ad-` here and `kccad-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_AD_NOTES: Record<string, SubtopicNote> = {
  "kcc-ad-carbonyl": KCC_AD_CARBONYL_NOTE,
  "kcc-ad-acids": KCC_AD_ACIDS_NOTE,
};

export const KCC_AD_SLUGS = Object.keys(KCC_AD_NOTES);
