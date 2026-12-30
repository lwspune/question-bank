import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_FW_BIODIVERSITY_NOTE } from "./biodiversity";
import { CT_SS_FW_FAUNA_NOTE } from "./fauna";
import { CT_SS_FW_WILDLIFE_NOTE } from "./wildlife";
import { CT_SS_FW_FORESTS_NOTE } from "./forests";
import { CT_SS_FW_COMMUNITIES_NOTE } from "./communities";

export { CT_SS_FW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/forest-and-wildlife-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-fw-` here and `ctxfw-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_FW_NOTES: Record<string, SubtopicNote> = {
  "ctx-fw-biodiversity": CT_SS_FW_BIODIVERSITY_NOTE,
  "ctx-fw-fauna": CT_SS_FW_FAUNA_NOTE,
  "ctx-fw-wildlife": CT_SS_FW_WILDLIFE_NOTE,
  "ctx-fw-forests": CT_SS_FW_FORESTS_NOTE,
  "ctx-fw-communities": CT_SS_FW_COMMUNITIES_NOTE,
};

export const CT_SS_FW_SLUGS = Object.keys(CT_SS_FW_NOTES);
