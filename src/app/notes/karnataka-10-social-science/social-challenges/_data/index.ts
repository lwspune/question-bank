import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_SC_LABOUR_NOTE } from "./labour";
import { KT_SS_SC_MARRIAGE_NOTE } from "./marriage";
import { KT_SS_SC_DOWRY_NOTE } from "./dowry";
import { KT_SS_SC_FOETICIDE_NOTE } from "./foeticide";

export { KT_SS_SC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/social-challenges/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-sc-` here and `ktxsc-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_SC_NOTES: Record<string, SubtopicNote> = {
  "ktx-sc-labour": KT_SS_SC_LABOUR_NOTE,
  "ktx-sc-marriage": KT_SS_SC_MARRIAGE_NOTE,
  "ktx-sc-dowry": KT_SS_SC_DOWRY_NOTE,
  "ktx-sc-foeticide": KT_SS_SC_FOETICIDE_NOTE,
};

export const KT_SS_SC_SLUGS = Object.keys(KT_SS_SC_NOTES);
