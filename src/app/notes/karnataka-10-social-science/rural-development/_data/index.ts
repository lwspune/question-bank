import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_RD_MEANING_NOTE } from "./meaning";
import { KT_SS_RD_PANCHAYAT_NOTE } from "./panchayat";

export { KT_SS_RD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/rural-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-rd-` here and `ktxrd-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_RD_NOTES: Record<string, SubtopicNote> = {
  "ktx-rd-meaning": KT_SS_RD_MEANING_NOTE,
  "ktx-rd-panchayat": KT_SS_RD_PANCHAYAT_NOTE,
};

export const KT_SS_RD_SLUGS = Object.keys(KT_SS_RD_NOTES);
