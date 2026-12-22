import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SS_RE_REVOLUTION_NOTE } from "./revolution";
import { MT_SS_RE_VIENNA_NOTE } from "./vienna";
import { MT_SS_RE_REVOLUTIONS_NOTE } from "./revolutions";
import { MT_SS_RE_UNIFICATION_NOTE } from "./unification";

export { MT_SS_RE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-social-science/the-rise-of-nationalism-in-europe/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtx-re-` here and `mtxre-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SS_RE_NOTES: Record<string, SubtopicNote> = {
  "mtx-re-revolution": MT_SS_RE_REVOLUTION_NOTE,
  "mtx-re-vienna": MT_SS_RE_VIENNA_NOTE,
  "mtx-re-revolutions": MT_SS_RE_REVOLUTIONS_NOTE,
  "mtx-re-unification": MT_SS_RE_UNIFICATION_NOTE,
};

export const MT_SS_RE_SLUGS = Object.keys(MT_SS_RE_NOTES);
