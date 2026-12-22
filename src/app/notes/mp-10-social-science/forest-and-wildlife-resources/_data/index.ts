import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_FW_BIODIVERSITY_NOTE } from "./biodiversity";
import { MT_SS_FW_CONSERVATION_NOTE } from "./conservation";
import { MT_SS_FW_TYPES_NOTE } from "./types";
import { MT_SS_FW_COMMUNITIES_NOTE } from "./communities";

export { MT_SS_FW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/forest-and-wildlife-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-fw-` here and `mtxfw-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_FW_NOTES: Record<string, SubtopicNote> = {
  "mtx-fw-biodiversity": MT_SS_FW_BIODIVERSITY_NOTE,
  "mtx-fw-conservation": MT_SS_FW_CONSERVATION_NOTE,
  "mtx-fw-types": MT_SS_FW_TYPES_NOTE,
  "mtx-fw-communities": MT_SS_FW_COMMUNITIES_NOTE,
};

export const MT_SS_FW_SLUGS = Object.keys(MT_SS_FW_NOTES);
