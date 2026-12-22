import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_MA_RESOURCES_NOTE } from "./resources";
import { BT_SC_MA_FORESTS_NOTE } from "./forests";
import { BT_SC_MA_WATER_NOTE } from "./water";

export { BT_SC_MA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/management-of-natural-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-ma-` here and `btsma-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_MA_NOTES: Record<string, SubtopicNote> = {
  "bts-ma-resources": BT_SC_MA_RESOURCES_NOTE,
  "bts-ma-forests": BT_SC_MA_FORESTS_NOTE,
  "bts-ma-water": BT_SC_MA_WATER_NOTE,
};

export const BT_SC_MA_SLUGS = Object.keys(BT_SC_MA_NOTES);
