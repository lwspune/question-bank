import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_WR_PROJECTS_NOTE } from "./projects";
import { MT_SS_WR_OPPOSITION_NOTE } from "./opposition";
import { MT_SS_WR_HARVESTING_NOTE } from "./harvesting";

export { MT_SS_WR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/water-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-wr-` here and `mtxwr-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_WR_NOTES: Record<string, SubtopicNote> = {
  "mtx-wr-projects": MT_SS_WR_PROJECTS_NOTE,
  "mtx-wr-opposition": MT_SS_WR_OPPOSITION_NOTE,
  "mtx-wr-harvesting": MT_SS_WR_HARVESTING_NOTE,
};

export const MT_SS_WR_SLUGS = Object.keys(MT_SS_WR_NOTES);
