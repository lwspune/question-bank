import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_WW_FIRST_NOTE } from "./first";
import { KT_SS_WW_SECOND_NOTE } from "./second";
import { KT_SS_WW_INDIA_NOTE } from "./india";

export { KT_SS_WW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/world-wars-and-indias-role/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-ww-` here and `ktxww-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_WW_NOTES: Record<string, SubtopicNote> = {
  "ktx-ww-first": KT_SS_WW_FIRST_NOTE,
  "ktx-ww-second": KT_SS_WW_SECOND_NOTE,
  "ktx-ww-india": KT_SS_WW_INDIA_NOTE,
};

export const KT_SS_WW_SLUGS = Object.keys(KT_SS_WW_NOTES);
