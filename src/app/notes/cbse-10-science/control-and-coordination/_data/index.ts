import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_CO_NERVOUS_NOTE } from "./nervous";
import { CT_SC_CO_REFLEX_NOTE } from "./reflex";
import { CT_SC_CO_BRAIN_NOTE } from "./brain";
import { CT_SC_CO_PLANTS_NOTE } from "./plants";
import { CT_SC_CO_HORMONES_NOTE } from "./hormones";

export { CT_SC_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-co-` here and `ctsco-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_CO_NOTES: Record<string, SubtopicNote> = {
  "cts-co-nervous": CT_SC_CO_NERVOUS_NOTE,
  "cts-co-reflex": CT_SC_CO_REFLEX_NOTE,
  "cts-co-brain": CT_SC_CO_BRAIN_NOTE,
  "cts-co-plants": CT_SC_CO_PLANTS_NOTE,
  "cts-co-hormones": CT_SC_CO_HORMONES_NOTE,
};

export const CT_SC_CO_SLUGS = Object.keys(CT_SC_CO_NOTES);
