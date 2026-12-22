import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_OP_ATTRIBUTES_NOTE } from "./attributes";
import { KA_BI_OP_GROWTH_NOTE } from "./growth";
import { KA_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { KA_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-op-` here and `kabop-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "kab-op-attributes": KA_BI_OP_ATTRIBUTES_NOTE,
  "kab-op-growth": KA_BI_OP_GROWTH_NOTE,
  "kab-op-interactions": KA_BI_OP_INTERACTIONS_NOTE,
};

export const KA_BI_OP_SLUGS = Object.keys(KA_BI_OP_NOTES);
