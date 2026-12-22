import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_SI_ACTIVITIES_NOTE } from "./activities";
import { BT_SS_SI_INDIA_NOTE } from "./india";

export { BT_SS_SI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/sectors-of-the-indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-si-` here and `btxsi-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_SI_NOTES: Record<string, SubtopicNote> = {
  "btx-si-activities": BT_SS_SI_ACTIVITIES_NOTE,
  "btx-si-india": BT_SS_SI_INDIA_NOTE,
};

export const BT_SS_SI_SLUGS = Object.keys(BT_SS_SI_NOTES);
