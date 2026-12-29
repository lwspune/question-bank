import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_AD_MONOTONIC_NOTE } from "./monotonic";
import { KEM_AD_EXTREMA_NOTE } from "./extrema";
import { KEM_AD_RATES_NOTE } from "./rates";

export { KEM_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-ad-` here and `kemad-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_AD_NOTES: Record<string, SubtopicNote> = {
  "kem-ad-monotonic": KEM_AD_MONOTONIC_NOTE,
  "kem-ad-extrema": KEM_AD_EXTREMA_NOTE,
  "kem-ad-rates": KEM_AD_RATES_NOTE,
};

export const KEM_AD_SLUGS = Object.keys(KEM_AD_NOTES);
