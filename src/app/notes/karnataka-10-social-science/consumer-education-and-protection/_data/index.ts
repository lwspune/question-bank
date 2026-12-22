import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_CE_RIGHTS_NOTE } from "./rights";
import { KT_SS_CE_FORUMS_NOTE } from "./forums";

export { KT_SS_CE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/consumer-education-and-protection/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-ce-` here and `ktxce-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_CE_NOTES: Record<string, SubtopicNote> = {
  "ktx-ce-rights": KT_SS_CE_RIGHTS_NOTE,
  "ktx-ce-forums": KT_SS_CE_FORUMS_NOTE,
};

export const KT_SS_CE_SLUGS = Object.keys(KT_SS_CE_NOTES);
