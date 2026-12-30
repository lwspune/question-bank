import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_NI_WAR_NOTE } from "./war";
import { CT_SS_NI_STRANDS_NOTE } from "./strands";
import { CT_SS_NI_CIVIL_NOTE } from "./civil";
import { CT_SS_NI_BELONGING_NOTE } from "./belonging";

export { CT_SS_NI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/nationalism-in-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-ni-` here and `ctxni-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_NI_NOTES: Record<string, SubtopicNote> = {
  "ctx-ni-war": CT_SS_NI_WAR_NOTE,
  "ctx-ni-strands": CT_SS_NI_STRANDS_NOTE,
  "ctx-ni-civil": CT_SS_NI_CIVIL_NOTE,
  "ctx-ni-belonging": CT_SS_NI_BELONGING_NOTE,
};

export const CT_SS_NI_SLUGS = Object.keys(CT_SS_NI_NOTES);
