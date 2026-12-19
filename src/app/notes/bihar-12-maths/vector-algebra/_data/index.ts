import type { SubtopicNote } from "@/app/notes/_types";
import { BH_MA_VA_TYPES_NOTE } from "./types";
import { BH_MA_VA_ADDITION_NOTE } from "./addition";
import { BH_MA_VA_COMPONENTS_NOTE } from "./components";
import { BH_MA_VA_DOT_NOTE } from "./dot";
import { BH_MA_VA_CROSS_NOTE } from "./cross";

export { BH_MA_VA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-maths/vector-algebra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhm-va-` here and `bhmva-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_MA_VA_NOTES: Record<string, SubtopicNote> = {
  "bhm-va-types": BH_MA_VA_TYPES_NOTE,
  "bhm-va-addition": BH_MA_VA_ADDITION_NOTE,
  "bhm-va-components": BH_MA_VA_COMPONENTS_NOTE,
  "bhm-va-dot": BH_MA_VA_DOT_NOTE,
  "bhm-va-cross": BH_MA_VA_CROSS_NOTE,
};

export const BH_MA_VA_SLUGS = Object.keys(BH_MA_VA_NOTES);
