import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_FE_MEANING_NOTE } from "./meaning";
import { MT_SS_FE_INDIA_NOTE } from "./india";
import { MT_SS_FE_PRACTICE_NOTE } from "./practice";
import { MT_SS_FE_DECENTRALISATION_NOTE } from "./decentralisation";

export { MT_SS_FE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/federalism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-fe-` here and `mtxfe-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_FE_NOTES: Record<string, SubtopicNote> = {
  "mtx-fe-meaning": MT_SS_FE_MEANING_NOTE,
  "mtx-fe-india": MT_SS_FE_INDIA_NOTE,
  "mtx-fe-practice": MT_SS_FE_PRACTICE_NOTE,
  "mtx-fe-decentralisation": MT_SS_FE_DECENTRALISATION_NOTE,
};

export const MT_SS_FE_SLUGS = Object.keys(MT_SS_FE_NOTES);
