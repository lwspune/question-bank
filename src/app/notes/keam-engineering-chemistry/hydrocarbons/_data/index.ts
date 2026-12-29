import type { SubtopicNote } from "@/app/notes/_types";
import { KEC_HC_ALKANES_NOTE } from "./alkanes";
import { KEC_HC_ALKENES_NOTE } from "./alkenes";
import { KEC_HC_AROMATIC_NOTE } from "./aromatic";

export { KEC_HC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-chemistry/hydrocarbons/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kec-hc-` here and `kechc-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEC_HC_NOTES: Record<string, SubtopicNote> = {
  "kec-hc-alkanes": KEC_HC_ALKANES_NOTE,
  "kec-hc-alkenes": KEC_HC_ALKENES_NOTE,
  "kec-hc-aromatic": KEC_HC_AROMATIC_NOTE,
};

export const KEC_HC_SLUGS = Object.keys(KEC_HC_NOTES);
