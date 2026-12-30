import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_WR_SCARCITY_NOTE } from "./scarcity";
import { CT_SS_WR_PROJECTS_NOTE } from "./projects";
import { CT_SS_WR_OPPOSITION_NOTE } from "./opposition";
import { CT_SS_WR_HARVESTING_NOTE } from "./harvesting";

export { CT_SS_WR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/water-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-wr-` here and `ctxwr-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_WR_NOTES: Record<string, SubtopicNote> = {
  "ctx-wr-scarcity": CT_SS_WR_SCARCITY_NOTE,
  "ctx-wr-projects": CT_SS_WR_PROJECTS_NOTE,
  "ctx-wr-opposition": CT_SS_WR_OPPOSITION_NOTE,
  "ctx-wr-harvesting": CT_SS_WR_HARVESTING_NOTE,
};

export const CT_SS_WR_SLUGS = Object.keys(CT_SS_WR_NOTES);
