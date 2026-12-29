import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_EI_FLUX_NOTE } from "./flux";
import { KEP_EI_INDUCTANCE_NOTE } from "./inductance";

export { KEP_EI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/electromagnetic-induction/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-ei-` here and `kepei-` on concept slugs.
 *
 * 2 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_EI_NOTES: Record<string, SubtopicNote> = {
  "kep-ei-flux": KEP_EI_FLUX_NOTE,
  "kep-ei-inductance": KEP_EI_INDUCTANCE_NOTE,
};

export const KEP_EI_SLUGS = Object.keys(KEP_EI_NOTES);
