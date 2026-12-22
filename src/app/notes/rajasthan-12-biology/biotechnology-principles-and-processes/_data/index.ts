import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_BP_RESTRICTION_NOTE } from "./restriction";
import { RJ_BI_BP_VECTORS_NOTE } from "./vectors";
import { RJ_BI_BP_ISOLATION_NOTE } from "./isolation";
import { RJ_BI_BP_INSERTION_NOTE } from "./insertion";

export { RJ_BI_BP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/biotechnology-principles-and-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-bp-` here and `rjbbp-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_BP_NOTES: Record<string, SubtopicNote> = {
  "rjb-bp-restriction": RJ_BI_BP_RESTRICTION_NOTE,
  "rjb-bp-vectors": RJ_BI_BP_VECTORS_NOTE,
  "rjb-bp-isolation": RJ_BI_BP_ISOLATION_NOTE,
  "rjb-bp-insertion": RJ_BI_BP_INSERTION_NOTE,
};

export const RJ_BI_BP_SLUGS = Object.keys(RJ_BI_BP_NOTES);
