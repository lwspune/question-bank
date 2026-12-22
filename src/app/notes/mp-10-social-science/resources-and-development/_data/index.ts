import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_RD_TYPES_NOTE } from "./types";
import { MT_SS_RD_DEVELOPMENT_NOTE } from "./development";
import { MT_SS_RD_LAND_NOTE } from "./land";
import { MT_SS_RD_DEGRADATION_NOTE } from "./degradation";
import { MT_SS_RD_SOIL_NOTE } from "./soil";

export { MT_SS_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/resources-and-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-rd-` here and `mtxrd-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_RD_NOTES: Record<string, SubtopicNote> = {
  "mtx-rd-types": MT_SS_RD_TYPES_NOTE,
  "mtx-rd-development": MT_SS_RD_DEVELOPMENT_NOTE,
  "mtx-rd-land": MT_SS_RD_LAND_NOTE,
  "mtx-rd-degradation": MT_SS_RD_DEGRADATION_NOTE,
  "mtx-rd-soil": MT_SS_RD_SOIL_NOTE,
};

export const MT_SS_RD_SLUGS = Object.keys(MT_SS_RD_NOTES);
