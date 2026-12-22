import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_BP_PRINCIPLES_NOTE } from "./principles";
import { MP_BI_BP_RESTRICTION_NOTE } from "./restriction";
import { MP_BI_BP_ISOLATION_NOTE } from "./isolation";
import { MP_BI_BP_INSERTION_NOTE } from "./insertion";

export { MP_BI_BP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/biotechnology-principles-and-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-bp-` here and `mpbbp-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_BP_NOTES: Record<string, SubtopicNote> = {
  "mpb-bp-principles": MP_BI_BP_PRINCIPLES_NOTE,
  "mpb-bp-restriction": MP_BI_BP_RESTRICTION_NOTE,
  "mpb-bp-isolation": MP_BI_BP_ISOLATION_NOTE,
  "mpb-bp-insertion": MP_BI_BP_INSERTION_NOTE,
};

export const MP_BI_BP_SLUGS = Object.keys(MP_BI_BP_NOTES);
