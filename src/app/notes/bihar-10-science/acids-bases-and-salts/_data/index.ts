import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_AB_PROPERTIES_NOTE } from "./properties";
import { BT_SC_AB_METALS_NOTE } from "./metals";
import { BT_SC_AB_PH_NOTE } from "./ph";
import { BT_SC_AB_SALT_NOTE } from "./salt";
import { BT_SC_AB_CRYSTAL_NOTE } from "./crystal";

export { BT_SC_AB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/acids-bases-and-salts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-ab-` here and `btsab-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_AB_NOTES: Record<string, SubtopicNote> = {
  "bts-ab-properties": BT_SC_AB_PROPERTIES_NOTE,
  "bts-ab-metals": BT_SC_AB_METALS_NOTE,
  "bts-ab-ph": BT_SC_AB_PH_NOTE,
  "bts-ab-salt": BT_SC_AB_SALT_NOTE,
  "bts-ab-crystal": BT_SC_AB_CRYSTAL_NOTE,
};

export const BT_SC_AB_SLUGS = Object.keys(BT_SC_AB_NOTES);
