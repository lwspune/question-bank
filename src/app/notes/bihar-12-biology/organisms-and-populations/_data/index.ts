import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_OP_ATTRIBUTES_NOTE } from "./attributes";
import { BH_BI_OP_GROWTH_NOTE } from "./growth";
import { BH_BI_OP_LIFEHISTORY_NOTE } from "./lifehistory";
import { BH_BI_OP_INTERACTIONS_NOTE } from "./interactions";

export { BH_BI_OP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/organisms-and-populations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-op-` here and `bhbop-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_OP_NOTES: Record<string, SubtopicNote> = {
  "bhb-op-attributes": BH_BI_OP_ATTRIBUTES_NOTE,
  "bhb-op-growth": BH_BI_OP_GROWTH_NOTE,
  "bhb-op-lifehistory": BH_BI_OP_LIFEHISTORY_NOTE,
  "bhb-op-interactions": BH_BI_OP_INTERACTIONS_NOTE,
};

export const BH_BI_OP_SLUGS = Object.keys(BH_BI_OP_NOTES);
