import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_EB_SUBSIDIARY_NOTE } from "./subsidiary";
import { KT_SS_EB_LAPSE_NOTE } from "./lapse";

export { KT_SS_EB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/the-extension-of-the-british-rule/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-eb-` here and `ktxeb-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_EB_NOTES: Record<string, SubtopicNote> = {
  "ktx-eb-subsidiary": KT_SS_EB_SUBSIDIARY_NOTE,
  "ktx-eb-lapse": KT_SS_EB_LAPSE_NOTE,
};

export const KT_SS_EB_SLUGS = Object.keys(KT_SS_EB_NOTES);
