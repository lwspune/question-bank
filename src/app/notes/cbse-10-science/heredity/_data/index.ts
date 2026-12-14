import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_HE_VARIATION_NOTE } from "./variation";
import { CT_SC_HE_MENDEL_NOTE } from "./mendel";
import { CT_SC_HE_EXPRESSION_NOTE } from "./expression";
import { CT_SC_HE_SEX_NOTE } from "./sex";

export { CT_SC_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/heredity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-he-` here and `ctshe-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_HE_NOTES: Record<string, SubtopicNote> = {
  "cts-he-variation": CT_SC_HE_VARIATION_NOTE,
  "cts-he-mendel": CT_SC_HE_MENDEL_NOTE,
  "cts-he-expression": CT_SC_HE_EXPRESSION_NOTE,
  "cts-he-sex": CT_SC_HE_SEX_NOTE,
};

export const CT_SC_HE_SLUGS = Object.keys(CT_SC_HE_NOTES);
