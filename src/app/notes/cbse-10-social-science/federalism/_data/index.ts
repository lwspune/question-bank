import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_FE_MEANING_NOTE } from "./meaning";
import { CT_SS_FE_INDIA_NOTE } from "./india";
import { CT_SS_FE_PRACTISED_NOTE } from "./practised";
import { CT_SS_FE_LOCAL_NOTE } from "./local";

export { CT_SS_FE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/federalism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-fe-` here and `ctxfe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_FE_NOTES: Record<string, SubtopicNote> = {
  "ctx-fe-meaning": CT_SS_FE_MEANING_NOTE,
  "ctx-fe-india": CT_SS_FE_INDIA_NOTE,
  "ctx-fe-practised": CT_SS_FE_PRACTISED_NOTE,
  "ctx-fe-local": CT_SS_FE_LOCAL_NOTE,
};

export const CT_SS_FE_SLUGS = Object.keys(CT_SS_FE_NOTES);
