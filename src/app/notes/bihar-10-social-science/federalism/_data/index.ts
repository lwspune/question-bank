import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_FE_MEANING_NOTE } from "./meaning";
import { BT_SS_FE_INDIA_NOTE } from "./india";
import { BT_SS_FE_PRACTICE_NOTE } from "./practice";
import { BT_SS_FE_DECENTRALISATION_NOTE } from "./decentralisation";

export { BT_SS_FE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/federalism/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-fe-` here and `btxfe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_FE_NOTES: Record<string, SubtopicNote> = {
  "btx-fe-meaning": BT_SS_FE_MEANING_NOTE,
  "btx-fe-india": BT_SS_FE_INDIA_NOTE,
  "btx-fe-practice": BT_SS_FE_PRACTICE_NOTE,
  "btx-fe-decentralisation": BT_SS_FE_DECENTRALISATION_NOTE,
};

export const BT_SS_FE_SLUGS = Object.keys(BT_SS_FE_NOTES);
