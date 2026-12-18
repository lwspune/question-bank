import type { SubtopicNote } from "@/app/notes/_types";
import { UT_MA_TR_SIMILAR_FIGURES_NOTE } from "./similar-figures";
import { UT_MA_TR_BPT_NOTE } from "./bpt";
import { UT_MA_TR_CRITERIA_NOTE } from "./criteria";

export { UT_MA_TR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `utm-tr-` here and `utmtr-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_MA_TR_NOTES: Record<string, SubtopicNote> = {
  "utm-tr-similar-figures": UT_MA_TR_SIMILAR_FIGURES_NOTE,
  "utm-tr-bpt": UT_MA_TR_BPT_NOTE,
  "utm-tr-criteria": UT_MA_TR_CRITERIA_NOTE,
};

export const UT_MA_TR_SLUGS = Object.keys(UT_MA_TR_NOTES);
