import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_BP_PRINCIPLES_NOTE } from "./principles";
import { CB_BI_BP_RESTRICTION_NOTE } from "./restriction";
import { CB_BI_BP_VECTORS_NOTE } from "./vectors";
import { CB_BI_BP_ISOLATION_NOTE } from "./isolation";
import { CB_BI_BP_INSERTION_NOTE } from "./insertion";

export { CB_BI_BP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/biotechnology-principles-and-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-bp-` here and `cbbbp-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_BP_NOTES: Record<string, SubtopicNote> = {
  "cbb-bp-principles": CB_BI_BP_PRINCIPLES_NOTE,
  "cbb-bp-restriction": CB_BI_BP_RESTRICTION_NOTE,
  "cbb-bp-vectors": CB_BI_BP_VECTORS_NOTE,
  "cbb-bp-isolation": CB_BI_BP_ISOLATION_NOTE,
  "cbb-bp-insertion": CB_BI_BP_INSERTION_NOTE,
};

export const CB_BI_BP_SLUGS = Object.keys(CB_BI_BP_NOTES);
