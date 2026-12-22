import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_CO_NERVOUS_NOTE } from "./nervous";
import { RT_SC_CO_BRAIN_NOTE } from "./brain";
import { RT_SC_CO_PLANTS_NOTE } from "./plants";
import { RT_SC_CO_HORMONES_NOTE } from "./hormones";

export { RT_SC_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-co-` here and `rtsco-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_CO_NOTES: Record<string, SubtopicNote> = {
  "rts-co-nervous": RT_SC_CO_NERVOUS_NOTE,
  "rts-co-brain": RT_SC_CO_BRAIN_NOTE,
  "rts-co-plants": RT_SC_CO_PLANTS_NOTE,
  "rts-co-hormones": RT_SC_CO_HORMONES_NOTE,
};

export const RT_SC_CO_SLUGS = Object.keys(RT_SC_CO_NOTES);
