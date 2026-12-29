import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_PB_G1415_NOTE } from "./g1415";
import { KCC_PB_G1718_NOTE } from "./g1718";

export { KCC_PB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/p-block/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-pb-` here and `kccpb-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_PB_NOTES: Record<string, SubtopicNote> = {
  "kcc-pb-g1415": KCC_PB_G1415_NOTE,
  "kcc-pb-g1718": KCC_PB_G1718_NOTE,
};

export const KCC_PB_SLUGS = Object.keys(KCC_PB_NOTES);
