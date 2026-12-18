import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_HE_MENDEL_NOTE } from "./mendel";
import { UT_SC_HE_EXPRESSION_NOTE } from "./expression";
import { UT_SC_HE_SEX_NOTE } from "./sex";

export { UT_SC_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/heredity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-he-` here and `utshe-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_HE_NOTES: Record<string, SubtopicNote> = {
  "uts-he-mendel": UT_SC_HE_MENDEL_NOTE,
  "uts-he-expression": UT_SC_HE_EXPRESSION_NOTE,
  "uts-he-sex": UT_SC_HE_SEX_NOTE,
};

export const UT_SC_HE_SLUGS = Object.keys(UT_SC_HE_NOTES);
