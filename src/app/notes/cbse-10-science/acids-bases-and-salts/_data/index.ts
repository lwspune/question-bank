import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_AB_PROPERTIES_NOTE } from "./properties";
import { CT_SC_AB_METALS_NOTE } from "./metals";
import { CT_SC_AB_NEUTRALISATION_NOTE } from "./neutralisation";
import { CT_SC_AB_PH_NOTE } from "./ph";
import { CT_SC_AB_SALT_NOTE } from "./salt";
import { CT_SC_AB_CRYSTAL_NOTE } from "./crystal";

export { CT_SC_AB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/acids-bases-and-salts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-ab-` here and `ctsab-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_AB_NOTES: Record<string, SubtopicNote> = {
  "cts-ab-properties": CT_SC_AB_PROPERTIES_NOTE,
  "cts-ab-metals": CT_SC_AB_METALS_NOTE,
  "cts-ab-neutralisation": CT_SC_AB_NEUTRALISATION_NOTE,
  "cts-ab-ph": CT_SC_AB_PH_NOTE,
  "cts-ab-salt": CT_SC_AB_SALT_NOTE,
  "cts-ab-crystal": CT_SC_AB_CRYSTAL_NOTE,
};

export const CT_SC_AB_SLUGS = Object.keys(CT_SC_AB_NOTES);
