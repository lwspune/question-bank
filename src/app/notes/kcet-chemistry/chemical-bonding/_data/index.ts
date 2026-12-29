import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_CB_BONDS_NOTE } from "./bonds";
import { KCC_CB_MOT_NOTE } from "./mot";

export { KCC_CB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/chemical-bonding/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-cb-` here and `kcccb-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_CB_NOTES: Record<string, SubtopicNote> = {
  "kcc-cb-bonds": KCC_CB_BONDS_NOTE,
  "kcc-cb-mot": KCC_CB_MOT_NOTE,
};

export const KCC_CB_SLUGS = Object.keys(KCC_CB_NOTES);
