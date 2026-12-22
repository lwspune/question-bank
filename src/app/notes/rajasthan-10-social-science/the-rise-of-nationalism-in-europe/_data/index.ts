import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SS_RE_REVOLUTION_NOTE } from "./revolution";
import { RT_SS_RE_LIBERALS_NOTE } from "./liberals";
import { RT_SS_RE_UNIFICATION_NOTE } from "./unification";
import { RT_SS_RE_ALLEGORY_NOTE } from "./allegory";

export { RT_SS_RE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-social-science/the-rise-of-nationalism-in-europe/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rtx-re-` here and `rtxre-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SS_RE_NOTES: Record<string, SubtopicNote> = {
  "rtx-re-revolution": RT_SS_RE_REVOLUTION_NOTE,
  "rtx-re-liberals": RT_SS_RE_LIBERALS_NOTE,
  "rtx-re-unification": RT_SS_RE_UNIFICATION_NOTE,
  "rtx-re-allegory": RT_SS_RE_ALLEGORY_NOTE,
};

export const RT_SS_RE_SLUGS = Object.keys(RT_SS_RE_NOTES);
