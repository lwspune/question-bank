import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_CT_COMMUNALISM_NOTE } from "./communalism";
import { KT_SS_CT_ILLITERACY_NOTE } from "./illiteracy";
import { KT_SS_CT_WOMEN_NOTE } from "./women";

export { KT_SS_CT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/challenges-of-india-and-their-remedies/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-ct-` here and `ktxct-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_CT_NOTES: Record<string, SubtopicNote> = {
  "ktx-ct-communalism": KT_SS_CT_COMMUNALISM_NOTE,
  "ktx-ct-illiteracy": KT_SS_CT_ILLITERACY_NOTE,
  "ktx-ct-women": KT_SS_CT_WOMEN_NOTE,
};

export const KT_SS_CT_SLUGS = Object.keys(KT_SS_CT_NOTES);
