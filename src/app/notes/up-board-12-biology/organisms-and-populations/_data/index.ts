import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_OP_ABIOTIC_NOTE } from "./abiotic";
import { UP_BI_OP_ATTRIBUTES_NOTE } from "./attributes";
import { UP_BI_OP_GROWTH_NOTE } from "./growth";
import { UP_BI_OP_LIFEHISTORY_NOTE } from "./lifehistory";
import { UP_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { UP_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-op-` here and `upbop-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "upb-op-abiotic": UP_BI_OP_ABIOTIC_NOTE,
  "upb-op-attributes": UP_BI_OP_ATTRIBUTES_NOTE,
  "upb-op-growth": UP_BI_OP_GROWTH_NOTE,
  "upb-op-lifehistory": UP_BI_OP_LIFEHISTORY_NOTE,
  "upb-op-interactions": UP_BI_OP_INTERACTIONS_NOTE,
};

export const UP_BI_OP_SLUGS = Object.keys(UP_BI_OP_NOTES);
