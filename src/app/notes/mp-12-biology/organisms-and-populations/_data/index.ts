import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_OP_ATTRIBUTES_NOTE } from "./attributes";
import { MP_BI_OP_GROWTH_NOTE } from "./growth";
import { MP_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { MP_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-op-` here and `mpbop-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "mpb-op-attributes": MP_BI_OP_ATTRIBUTES_NOTE,
  "mpb-op-growth": MP_BI_OP_GROWTH_NOTE,
  "mpb-op-interactions": MP_BI_OP_INTERACTIONS_NOTE,
};

export const MP_BI_OP_SLUGS = Object.keys(MP_BI_OP_NOTES);
