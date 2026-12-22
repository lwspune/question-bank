import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_EN_ENTREPRENEURS_NOTE } from "./entrepreneurs";
import { KT_SS_EN_SUPPORT_NOTE } from "./support";

export { KT_SS_EN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/entrepreneurship/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-en-` here and `ktxen-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_EN_NOTES: Record<string, SubtopicNote> = {
  "ktx-en-entrepreneurs": KT_SS_EN_ENTREPRENEURS_NOTE,
  "ktx-en-support": KT_SS_EN_SUPPORT_NOTE,
};

export const KT_SS_EN_SLUGS = Object.keys(KT_SS_EN_NOTES);
