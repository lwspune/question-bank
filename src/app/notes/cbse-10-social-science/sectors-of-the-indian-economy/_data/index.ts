import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_SI_ACTIVITIES_NOTE } from "./activities";
import { CT_SS_SI_COMPARING_NOTE } from "./comparing";
import { CT_SS_SI_INDIA_NOTE } from "./india";
import { CT_SS_SI_ORGANISED_NOTE } from "./organised";
import { CT_SS_SI_OWNERSHIP_NOTE } from "./ownership";

export { CT_SS_SI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/sectors-of-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-si-` here and `ctxsi-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_SI_NOTES: Record<string, SubtopicNote> = {
  "ctx-si-activities": CT_SS_SI_ACTIVITIES_NOTE,
  "ctx-si-comparing": CT_SS_SI_COMPARING_NOTE,
  "ctx-si-india": CT_SS_SI_INDIA_NOTE,
  "ctx-si-organised": CT_SS_SI_ORGANISED_NOTE,
  "ctx-si-ownership": CT_SS_SI_OWNERSHIP_NOTE,
};

export const CT_SS_SI_SLUGS = Object.keys(CT_SS_SI_NOTES);
