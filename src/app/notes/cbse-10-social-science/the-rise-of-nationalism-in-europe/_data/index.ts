import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_RE_REVOLUTION_NOTE } from "./revolution";
import { CT_SS_RE_LIBERALS_NOTE } from "./liberals";
import { CT_SS_RE_REVOLTS_NOTE } from "./revolts";
import { CT_SS_RE_UNIFICATION_NOTE } from "./unification";
import { CT_SS_RE_ALLEGORY_NOTE } from "./allegory";
import { CT_SS_RE_BALKANS_NOTE } from "./balkans";

export { CT_SS_RE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/the-rise-of-nationalism-in-europe/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-re-` here and `ctxre-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_RE_NOTES: Record<string, SubtopicNote> = {
  "ctx-re-revolution": CT_SS_RE_REVOLUTION_NOTE,
  "ctx-re-liberals": CT_SS_RE_LIBERALS_NOTE,
  "ctx-re-revolts": CT_SS_RE_REVOLTS_NOTE,
  "ctx-re-unification": CT_SS_RE_UNIFICATION_NOTE,
  "ctx-re-allegory": CT_SS_RE_ALLEGORY_NOTE,
  "ctx-re-balkans": CT_SS_RE_BALKANS_NOTE,
};

export const CT_SS_RE_SLUGS = Object.keys(CT_SS_RE_NOTES);
