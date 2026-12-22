import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_PC_EARLY_NOTE } from "./early";
import { BT_SC_PC_MENDELEEV_NOTE } from "./mendeleev";
import { BT_SC_PC_MODERN_NOTE } from "./modern";
import { BT_SC_PC_TRENDS_NOTE } from "./trends";

export { BT_SC_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/periodic-classification-of-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-pc-` here and `btspc-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_PC_NOTES: Record<string, SubtopicNote> = {
  "bts-pc-early": BT_SC_PC_EARLY_NOTE,
  "bts-pc-mendeleev": BT_SC_PC_MENDELEEV_NOTE,
  "bts-pc-modern": BT_SC_PC_MODERN_NOTE,
  "bts-pc-trends": BT_SC_PC_TRENDS_NOTE,
};

export const BT_SC_PC_SLUGS = Object.keys(BT_SC_PC_NOTES);
