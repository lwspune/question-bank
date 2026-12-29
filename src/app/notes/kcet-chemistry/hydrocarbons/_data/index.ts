import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_HC_OPEN_NOTE } from "./open";
import { KCC_HC_ALKYNES_NOTE } from "./alkynes";

export { KCC_HC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/hydrocarbons/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-hc-` here and `kcchc-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_HC_NOTES: Record<string, SubtopicNote> = {
  "kcc-hc-open": KCC_HC_OPEN_NOTE,
  "kcc-hc-alkynes": KCC_HC_ALKYNES_NOTE,
};

export const KCC_HC_SLUGS = Object.keys(KCC_HC_NOTES);
