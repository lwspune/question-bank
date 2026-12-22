import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_CMS_OFFICE_NOTE } from "./office";

export { RRU_MS_OFFICE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-computer/ms-office/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-cms-` here and `rrucms-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/ms-office.ts). Order matches `subtopicOrder`.
 */
export const RRU_MS_OFFICE_NOTES: Record<string, SubtopicNote> = {
  "rru-cms-office": RRU_CMS_OFFICE_NOTE,
};

export const RRU_MS_OFFICE_SLUGS = Object.keys(RRU_MS_OFFICE_NOTES);
