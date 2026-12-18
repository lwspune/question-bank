import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_AB_PROPERTIES_NOTE } from "./properties";
import { UT_SC_AB_METALS_NOTE } from "./metals";
import { UT_SC_AB_NEUTRALISATION_NOTE } from "./neutralisation";
import { UT_SC_AB_PH_NOTE } from "./ph";
import { UT_SC_AB_SALT_NOTE } from "./salt";
import { UT_SC_AB_CRYSTAL_NOTE } from "./crystal";

export { UT_SC_AB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/acids-bases-and-salts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-ab-` here and `utsab-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_AB_NOTES: Record<string, SubtopicNote> = {
  "uts-ab-properties": UT_SC_AB_PROPERTIES_NOTE,
  "uts-ab-metals": UT_SC_AB_METALS_NOTE,
  "uts-ab-neutralisation": UT_SC_AB_NEUTRALISATION_NOTE,
  "uts-ab-ph": UT_SC_AB_PH_NOTE,
  "uts-ab-salt": UT_SC_AB_SALT_NOTE,
  "uts-ab-crystal": UT_SC_AB_CRYSTAL_NOTE,
};

export const UT_SC_AB_SLUGS = Object.keys(UT_SC_AB_NOTES);
