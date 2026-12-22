import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_EG_PLANNING_NOTE } from "./planning";
import { KT_SS_EG_GREEN_NOTE } from "./green";
import { KT_SS_EG_NITI_NOTE } from "./niti";

export { KT_SS_EG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/economy-and-government/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-eg-` here and `ktxeg-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_EG_NOTES: Record<string, SubtopicNote> = {
  "ktx-eg-planning": KT_SS_EG_PLANNING_NOTE,
  "ktx-eg-green": KT_SS_EG_GREEN_NOTE,
  "ktx-eg-niti": KT_SS_EG_NITI_NOTE,
};

export const KT_SS_EG_SLUGS = Object.keys(KT_SS_EG_NOTES);
