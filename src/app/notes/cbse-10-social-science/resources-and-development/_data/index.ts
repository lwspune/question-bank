import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_RD_TYPES_NOTE } from "./types";
import { CT_SS_RD_DEVELOPMENT_NOTE } from "./development";
import { CT_SS_RD_PLANNING_NOTE } from "./planning";
import { CT_SS_RD_LAND_NOTE } from "./land";
import { CT_SS_RD_DEGRADATION_NOTE } from "./degradation";
import { CT_SS_RD_SOIL_NOTE } from "./soil";

export { CT_SS_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/resources-and-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-rd-` here and `ctxrd-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_RD_NOTES: Record<string, SubtopicNote> = {
  "ctx-rd-types": CT_SS_RD_TYPES_NOTE,
  "ctx-rd-development": CT_SS_RD_DEVELOPMENT_NOTE,
  "ctx-rd-planning": CT_SS_RD_PLANNING_NOTE,
  "ctx-rd-land": CT_SS_RD_LAND_NOTE,
  "ctx-rd-degradation": CT_SS_RD_DEGRADATION_NOTE,
  "ctx-rd-soil": CT_SS_RD_SOIL_NOTE,
};

export const CT_SS_RD_SLUGS = Object.keys(CT_SS_RD_NOTES);
