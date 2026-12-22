import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_IT_BRANCHES_NOTE } from "./branches";
import { KA_MA_IT_VALUES_NOTE } from "./values";
import { KA_MA_IT_PROPERTIES_NOTE } from "./properties";

export { KA_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-it-` here and `kamit-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "kam-it-branches": KA_MA_IT_BRANCHES_NOTE,
  "kam-it-values": KA_MA_IT_VALUES_NOTE,
  "kam-it-properties": KA_MA_IT_PROPERTIES_NOTE,
};

export const KA_MA_IT_SLUGS = Object.keys(KA_MA_IT_NOTES);
