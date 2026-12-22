import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_ME_OCCURRENCE_NOTE } from "./occurrence";
import { MT_SS_ME_FERROUS_NOTE } from "./ferrous";
import { MT_SS_ME_CONVENTIONAL_NOTE } from "./conventional";

export { MT_SS_ME_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/minerals-and-energy-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-me-` here and `mtxme-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_ME_NOTES: Record<string, SubtopicNote> = {
  "mtx-me-occurrence": MT_SS_ME_OCCURRENCE_NOTE,
  "mtx-me-ferrous": MT_SS_ME_FERROUS_NOTE,
  "mtx-me-conventional": MT_SS_ME_CONVENTIONAL_NOTE,
};

export const MT_SS_ME_SLUGS = Object.keys(MT_SS_ME_NOTES);
