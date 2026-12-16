import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_OP_ATTRIBUTES_NOTE } from "./attributes";
import { CB_BI_OP_GROWTH_NOTE } from "./growth";
import { CB_BI_OP_LIFEHISTORY_NOTE } from "./lifehistory";
import { CB_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { CB_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-op-` here and `cbbop-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "cbb-op-attributes": CB_BI_OP_ATTRIBUTES_NOTE,
  "cbb-op-growth": CB_BI_OP_GROWTH_NOTE,
  "cbb-op-lifehistory": CB_BI_OP_LIFEHISTORY_NOTE,
  "cbb-op-interactions": CB_BI_OP_INTERACTIONS_NOTE,
};

export const CB_BI_OP_SLUGS = Object.keys(CB_BI_OP_NOTES);
