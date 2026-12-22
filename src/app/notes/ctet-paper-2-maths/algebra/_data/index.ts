import type { SubtopicNote } from "@/app/notes/_types";
import { C2_MA_AL_EXPRESSIONS_NOTE } from "./expressions";
import { C2_MA_AL_RATIO_NOTE } from "./ratio";

export { C2_MA_AL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-maths/algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2m-al-` here and `c2mal-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_MA_AL_NOTES: Record<string, SubtopicNote> = {
  "c2m-al-expressions": C2_MA_AL_EXPRESSIONS_NOTE,
  "c2m-al-ratio": C2_MA_AL_RATIO_NOTE,
};

export const C2_MA_AL_SLUGS = Object.keys(C2_MA_AL_NOTES);
