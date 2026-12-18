import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_HA_NOMENCLATURE_NOTE } from "./nomenclature";
import { UP_CH_HA_BOND_NOTE } from "./bond";
import { UP_CH_HA_PREPARATION_NOTE } from "./preparation";
import { UP_CH_HA_HALOARENES_NOTE } from "./haloarenes";
import { UP_CH_HA_REACTIONS_NOTE } from "./reactions";
import { UP_CH_HA_POLYHALOGEN_NOTE } from "./polyhalogen";

export { UP_CH_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/haloalkanes-and-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-ha-` here and `upcha-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_HA_NOTES: Record<string, SubtopicNote> = {
  "upc-ha-nomenclature": UP_CH_HA_NOMENCLATURE_NOTE,
  "upc-ha-bond": UP_CH_HA_BOND_NOTE,
  "upc-ha-preparation": UP_CH_HA_PREPARATION_NOTE,
  "upc-ha-haloarenes": UP_CH_HA_HALOARENES_NOTE,
  "upc-ha-reactions": UP_CH_HA_REACTIONS_NOTE,
  "upc-ha-polyhalogen": UP_CH_HA_POLYHALOGEN_NOTE,
};

export const UP_CH_HA_SLUGS = Object.keys(UP_CH_HA_NOTES);
