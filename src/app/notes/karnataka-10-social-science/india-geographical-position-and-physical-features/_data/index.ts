import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_GP_MAP_NOTE } from "./map";
import { KT_SS_GP_PHYSICAL_NOTE } from "./physical";

export { KT_SS_GP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/india-geographical-position-and-physical-features/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-gp-` here and `ktxgp-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_GP_NOTES: Record<string, SubtopicNote> = {
  "ktx-gp-map": KT_SS_GP_MAP_NOTE,
  "ktx-gp-physical": KT_SS_GP_PHYSICAL_NOTE,
};

export const KT_SS_GP_SLUGS = Object.keys(KT_SS_GP_NOTES);
