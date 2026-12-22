import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_CO_NEURONS_NOTE } from "./neurons";
import { BT_SC_CO_REFLEXES_NOTE } from "./reflexes";
import { BT_SC_CO_BRAIN_NOTE } from "./brain";
import { BT_SC_CO_PLANTS_NOTE } from "./plants";
import { BT_SC_CO_HORMONES_NOTE } from "./hormones";

export { BT_SC_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-co-` here and `btsco-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_CO_NOTES: Record<string, SubtopicNote> = {
  "bts-co-neurons": BT_SC_CO_NEURONS_NOTE,
  "bts-co-reflexes": BT_SC_CO_REFLEXES_NOTE,
  "bts-co-brain": BT_SC_CO_BRAIN_NOTE,
  "bts-co-plants": BT_SC_CO_PLANTS_NOTE,
  "bts-co-hormones": BT_SC_CO_HORMONES_NOTE,
};

export const BT_SC_CO_SLUGS = Object.keys(BT_SC_CO_NOTES);
