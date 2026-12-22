import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_AB_PROPERTIES_NOTE } from "./properties";
import { RT_SC_AB_METALS_NOTE } from "./metals";
import { RT_SC_AB_PH_NOTE } from "./ph";
import { RT_SC_AB_SALT_NOTE } from "./salt";
import { RT_SC_AB_CRYSTAL_NOTE } from "./crystal";

export { RT_SC_AB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/acids-bases-and-salts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-ab-` here and `rtsab-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_AB_NOTES: Record<string, SubtopicNote> = {
  "rts-ab-properties": RT_SC_AB_PROPERTIES_NOTE,
  "rts-ab-metals": RT_SC_AB_METALS_NOTE,
  "rts-ab-ph": RT_SC_AB_PH_NOTE,
  "rts-ab-salt": RT_SC_AB_SALT_NOTE,
  "rts-ab-crystal": RT_SC_AB_CRYSTAL_NOTE,
};

export const RT_SC_AB_SLUGS = Object.keys(RT_SC_AB_NOTES);
