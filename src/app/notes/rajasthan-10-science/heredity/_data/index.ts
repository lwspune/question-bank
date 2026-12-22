import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_HE_MENDEL_NOTE } from "./mendel";
import { RT_SC_HE_SEX_NOTE } from "./sex";
import { RT_SC_HE_EVOLUTION_NOTE } from "./evolution";

export { RT_SC_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/heredity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-he-` here and `rtshe-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_HE_NOTES: Record<string, SubtopicNote> = {
  "rts-he-mendel": RT_SC_HE_MENDEL_NOTE,
  "rts-he-sex": RT_SC_HE_SEX_NOTE,
  "rts-he-evolution": RT_SC_HE_EVOLUTION_NOTE,
};

export const RT_SC_HE_SLUGS = Object.keys(RT_SC_HE_NOTES);
