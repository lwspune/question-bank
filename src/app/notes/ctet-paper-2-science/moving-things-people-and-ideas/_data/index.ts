import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SC_MT_MOTION_NOTE } from "./motion";

export { C2_SC_MT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-science/moving-things-people-and-ideas/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2s-mt-` here and `c2smt-` on concept slugs.
 *
 * 1 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SC_MT_NOTES: Record<string, SubtopicNote> = {
  "c2s-mt-motion": C2_SC_MT_MOTION_NOTE,
};

export const C2_SC_MT_SLUGS = Object.keys(C2_SC_MT_NOTES);
