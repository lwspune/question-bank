import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_FW_CAUSES_NOTE } from "./causes";
import { KT_SS_FW_EFFECTS_NOTE } from "./effects";

export { KT_SS_FW_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/the-first-war-of-indian-independence-1857/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-fw-` here and `ktxfw-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_FW_NOTES: Record<string, SubtopicNote> = {
  "ktx-fw-causes": KT_SS_FW_CAUSES_NOTE,
  "ktx-fw-effects": KT_SS_FW_EFFECTS_NOTE,
};

export const KT_SS_FW_SLUGS = Object.keys(KT_SS_FW_NOTES);
