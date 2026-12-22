import type { SubtopicNote } from "@/app/notes/_types";
import { MP_PH_AT_RUTHERFORD_NOTE } from "./rutherford";
import { MP_PH_AT_BOHR_NOTE } from "./bohr";

export { MP_PH_AT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-physics/atoms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpp-at-` here and `mppat-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_PH_AT_NOTES: Record<string, SubtopicNote> = {
  "mpp-at-rutherford": MP_PH_AT_RUTHERFORD_NOTE,
  "mpp-at-bohr": MP_PH_AT_BOHR_NOTE,
};

export const MP_PH_AT_SLUGS = Object.keys(MP_PH_AT_NOTES);
