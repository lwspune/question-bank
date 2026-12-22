import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_IT_BRANCHES_NOTE } from "./branches";
import { MP_MA_IT_VALUES_NOTE } from "./values";
import { MP_MA_IT_IDENTITIES_NOTE } from "./identities";

export { MP_MA_IT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/inverse-trigonometric-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-it-` here and `mpmit-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_IT_NOTES: Record<string, SubtopicNote> = {
  "mpm-it-branches": MP_MA_IT_BRANCHES_NOTE,
  "mpm-it-values": MP_MA_IT_VALUES_NOTE,
  "mpm-it-identities": MP_MA_IT_IDENTITIES_NOTE,
};

export const MP_MA_IT_SLUGS = Object.keys(MP_MA_IT_NOTES);
