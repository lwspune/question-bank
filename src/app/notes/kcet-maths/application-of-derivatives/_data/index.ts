import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_AD_RATES_NOTE } from "./rates";
import { KCM_AD_MONOTONIC_NOTE } from "./monotonic";
import { KCM_AD_EXTREMA_NOTE } from "./extrema";

export { KCM_AD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/application-of-derivatives/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-ad-` here and `kcmad-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_AD_NOTES: Record<string, SubtopicNote> = {
  "kcm-ad-rates": KCM_AD_RATES_NOTE,
  "kcm-ad-monotonic": KCM_AD_MONOTONIC_NOTE,
  "kcm-ad-extrema": KCM_AD_EXTREMA_NOTE,
};

export const KCM_AD_SLUGS = Object.keys(KCM_AD_NOTES);
