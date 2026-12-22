import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_AB_PROPERTIES_NOTE } from "./properties";
import { MT_SC_AB_METALS_NOTE } from "./metals";
import { MT_SC_AB_NEUTRALISATION_NOTE } from "./neutralisation";
import { MT_SC_AB_PH_NOTE } from "./ph";
import { MT_SC_AB_SALT_NOTE } from "./salt";
import { MT_SC_AB_CRYSTAL_NOTE } from "./crystal";

export { MT_SC_AB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/acids-bases-and-salts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-ab-` here and `mtsab-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_AB_NOTES: Record<string, SubtopicNote> = {
  "mts-ab-properties": MT_SC_AB_PROPERTIES_NOTE,
  "mts-ab-metals": MT_SC_AB_METALS_NOTE,
  "mts-ab-neutralisation": MT_SC_AB_NEUTRALISATION_NOTE,
  "mts-ab-ph": MT_SC_AB_PH_NOTE,
  "mts-ab-salt": MT_SC_AB_SALT_NOTE,
  "mts-ab-crystal": MT_SC_AB_CRYSTAL_NOTE,
};

export const MT_SC_AB_SLUGS = Object.keys(MT_SC_AB_NOTES);
