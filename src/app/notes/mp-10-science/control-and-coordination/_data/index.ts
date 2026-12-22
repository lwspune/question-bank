import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_CO_NERVOUS_NOTE } from "./nervous";
import { MT_SC_CO_REFLEX_NOTE } from "./reflex";
import { MT_SC_CO_BRAIN_NOTE } from "./brain";
import { MT_SC_CO_PLANTS_NOTE } from "./plants";
import { MT_SC_CO_HORMONES_NOTE } from "./hormones";

export { MT_SC_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-co-` here and `mtsco-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_CO_NOTES: Record<string, SubtopicNote> = {
  "mts-co-nervous": MT_SC_CO_NERVOUS_NOTE,
  "mts-co-reflex": MT_SC_CO_REFLEX_NOTE,
  "mts-co-brain": MT_SC_CO_BRAIN_NOTE,
  "mts-co-plants": MT_SC_CO_PLANTS_NOTE,
  "mts-co-hormones": MT_SC_CO_HORMONES_NOTE,
};

export const MT_SC_CO_SLUGS = Object.keys(MT_SC_CO_NOTES);
