import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_OF_BANKS_NOTE } from "./banks";
import { BT_SS_OF_NATIONALISATION_NOTE } from "./nationalisation";
import { BT_SS_OF_RURAL_NOTE } from "./rural";

export { BT_SS_OF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/our-financial-institutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-of-` here and `btxof-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_OF_NOTES: Record<string, SubtopicNote> = {
  "btx-of-banks": BT_SS_OF_BANKS_NOTE,
  "btx-of-nationalisation": BT_SS_OF_NATIONALISATION_NOTE,
  "btx-of-rural": BT_SS_OF_RURAL_NOTE,
};

export const BT_SS_OF_SLUGS = Object.keys(BT_SS_OF_NOTES);
