import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_BP_PRINCIPLES_NOTE } from "./principles";
import { UP_BI_BP_RESTRICTION_NOTE } from "./restriction";
import { UP_BI_BP_VECTORS_NOTE } from "./vectors";
import { UP_BI_BP_ISOLATION_NOTE } from "./isolation";
import { UP_BI_BP_INSERTION_NOTE } from "./insertion";

export { UP_BI_BP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/biotechnology-principles-and-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-bp-` here and `upbbp-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_BP_NOTES: Record<string, SubtopicNote> = {
  "upb-bp-principles": UP_BI_BP_PRINCIPLES_NOTE,
  "upb-bp-restriction": UP_BI_BP_RESTRICTION_NOTE,
  "upb-bp-vectors": UP_BI_BP_VECTORS_NOTE,
  "upb-bp-isolation": UP_BI_BP_ISOLATION_NOTE,
  "upb-bp-insertion": UP_BI_BP_INSERTION_NOTE,
};

export const UP_BI_BP_SLUGS = Object.keys(UP_BI_BP_NOTES);
