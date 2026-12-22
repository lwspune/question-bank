import type { SubtopicNote } from "@/app/notes/_types";
import { MP_MA_TG_DIRCOS_NOTE } from "./dircos";
import { MP_MA_TG_LINEEQ_NOTE } from "./lineeq";
import { MP_MA_TG_ANGLEPAIR_NOTE } from "./anglepair";
import { MP_MA_TG_SHORTEST_NOTE } from "./shortest";

export { MP_MA_TG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-maths/three-dimensional-geometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpm-tg-` here and `mpmtg-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_MA_TG_NOTES: Record<string, SubtopicNote> = {
  "mpm-tg-dircos": MP_MA_TG_DIRCOS_NOTE,
  "mpm-tg-lineeq": MP_MA_TG_LINEEQ_NOTE,
  "mpm-tg-anglepair": MP_MA_TG_ANGLEPAIR_NOTE,
  "mpm-tg-shortest": MP_MA_TG_SHORTEST_NOTE,
};

export const MP_MA_TG_SLUGS = Object.keys(MP_MA_TG_NOTES);
