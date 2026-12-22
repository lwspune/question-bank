import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_OP_ENVIRONMENT_NOTE } from "./environment";
import { RJ_BI_OP_ATTRIBUTES_NOTE } from "./attributes";
import { RJ_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { RJ_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-op-` here and `rjbop-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "rjb-op-environment": RJ_BI_OP_ENVIRONMENT_NOTE,
  "rjb-op-attributes": RJ_BI_OP_ATTRIBUTES_NOTE,
  "rjb-op-interactions": RJ_BI_OP_INTERACTIONS_NOTE,
};

export const RJ_BI_OP_SLUGS = Object.keys(RJ_BI_OP_NOTES);
