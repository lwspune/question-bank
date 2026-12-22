import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SS_PC_BOOKS_NOTE } from "./books";
import { BT_SS_PC_INDIA_NOTE } from "./india";

export { BT_SS_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-social-science/print-culture-and-the-modern-world/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `btx-pc-` here and `btxpc-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SS_PC_NOTES: Record<string, SubtopicNote> = {
  "btx-pc-books": BT_SS_PC_BOOKS_NOTE,
  "btx-pc-india": BT_SS_PC_INDIA_NOTE,
};

export const BT_SS_PC_SLUGS = Object.keys(BT_SS_PC_NOTES);
