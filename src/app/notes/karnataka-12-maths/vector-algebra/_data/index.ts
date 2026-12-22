import type { SubtopicNote } from "@/app/notes/_types";
import { KA_MA_VA_TYPES_NOTE } from "./types";
import { KA_MA_VA_ADDITION_NOTE } from "./addition";
import { KA_MA_VA_COMPONENTS_NOTE } from "./components";
import { KA_MA_VA_SECTION_NOTE } from "./section";
import { KA_MA_VA_DOT_NOTE } from "./dot";
import { KA_MA_VA_CROSS_NOTE } from "./cross";

export { KA_MA_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kam-va-` here and `kamva-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_MA_VA_NOTES: Record<string, SubtopicNote> = {
  "kam-va-types": KA_MA_VA_TYPES_NOTE,
  "kam-va-addition": KA_MA_VA_ADDITION_NOTE,
  "kam-va-components": KA_MA_VA_COMPONENTS_NOTE,
  "kam-va-section": KA_MA_VA_SECTION_NOTE,
  "kam-va-dot": KA_MA_VA_DOT_NOTE,
  "kam-va-cross": KA_MA_VA_CROSS_NOTE,
};

export const KA_MA_VA_SLUGS = Object.keys(KA_MA_VA_NOTES);
