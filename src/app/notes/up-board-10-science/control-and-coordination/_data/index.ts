import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_CO_NERVOUS_NOTE } from "./nervous";
import { UT_SC_CO_REFLEX_NOTE } from "./reflex";
import { UT_SC_CO_BRAIN_NOTE } from "./brain";
import { UT_SC_CO_PLANTS_NOTE } from "./plants";
import { UT_SC_CO_HORMONES_NOTE } from "./hormones";

export { UT_SC_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-co-` here and `utsco-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_CO_NOTES: Record<string, SubtopicNote> = {
  "uts-co-nervous": UT_SC_CO_NERVOUS_NOTE,
  "uts-co-reflex": UT_SC_CO_REFLEX_NOTE,
  "uts-co-brain": UT_SC_CO_BRAIN_NOTE,
  "uts-co-plants": UT_SC_CO_PLANTS_NOTE,
  "uts-co-hormones": UT_SC_CO_HORMONES_NOTE,
};

export const UT_SC_CO_SLUGS = Object.keys(UT_SC_CO_NOTES);
