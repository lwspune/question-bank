import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_WE_DIVISION_NOTE } from "./division";
import { KT_SS_WE_WORKERS_NOTE } from "./workers";
import { KT_SS_WE_UNEMPLOYMENT_NOTE } from "./unemployment";

export { KT_SS_WE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/work-and-economic-life/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-we-` here and `ktxwe-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_WE_NOTES: Record<string, SubtopicNote> = {
  "ktx-we-division": KT_SS_WE_DIVISION_NOTE,
  "ktx-we-workers": KT_SS_WE_WORKERS_NOTE,
  "ktx-we-unemployment": KT_SS_WE_UNEMPLOYMENT_NOTE,
};

export const KT_SS_WE_SLUGS = Object.keys(KT_SS_WE_NOTES);
