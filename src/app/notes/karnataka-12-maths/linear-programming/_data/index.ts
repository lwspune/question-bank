import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_LP_GRAPHICAL_NOTE } from "./graphical";

export { KA_MA_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/linear-programming/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-lp-` here and `kamlp-` on concept slugs.
 *
 * 1 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_LP_NOTES: Record<string, SubtopicNote> = {
  "kam-lp-graphical": KA_MA_LP_GRAPHICAL_NOTE,
};

export const KA_MA_LP_SLUGS = Object.keys(KA_MA_LP_NOTES);
