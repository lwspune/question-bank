import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_NI_WAR_NOTE } from "./war";
import { MT_SS_NI_STRANDS_NOTE } from "./strands";
import { MT_SS_NI_CIVIL_NOTE } from "./civil";
import { MT_SS_NI_BELONGING_NOTE } from "./belonging";

export { MT_SS_NI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/nationalism-in-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-ni-` here and `mtxni-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_NI_NOTES: Record<string, SubtopicNote> = {
  "mtx-ni-war": MT_SS_NI_WAR_NOTE,
  "mtx-ni-strands": MT_SS_NI_STRANDS_NOTE,
  "mtx-ni-civil": MT_SS_NI_CIVIL_NOTE,
  "mtx-ni-belonging": MT_SS_NI_BELONGING_NOTE,
};

export const MT_SS_NI_SLUGS = Object.keys(MT_SS_NI_NOTES);
