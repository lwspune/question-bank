import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_ND_CYCLONES_NOTE } from "./cyclones";
import { KT_SS_ND_EARTHQUAKES_NOTE } from "./earthquakes";

export { KT_SS_ND_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/india-natural-disasters/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-nd-` here and `ktxnd-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_ND_NOTES: Record<string, SubtopicNote> = {
  "ktx-nd-cyclones": KT_SS_ND_CYCLONES_NOTE,
  "ktx-nd-earthquakes": KT_SS_ND_EARTHQUAKES_NOTE,
};

export const KT_SS_ND_SLUGS = Object.keys(KT_SS_ND_NOTES);
