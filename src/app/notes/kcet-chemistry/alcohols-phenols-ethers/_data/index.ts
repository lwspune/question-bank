import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_AL_ALCOHOLS_NOTE } from "./alcohols";
import { KCC_AL_PHENOLS_NOTE } from "./phenols";

export { KCC_AL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/alcohols-phenols-ethers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-al-` here and `kccal-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_AL_NOTES: Record<string, SubtopicNote> = {
  "kcc-al-alcohols": KCC_AL_ALCOHOLS_NOTE,
  "kcc-al-phenols": KCC_AL_PHENOLS_NOTE,
};

export const KCC_AL_SLUGS = Object.keys(KCC_AL_NOTES);
