import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_CO_NEURONS_NOTE } from "./neurons";
import { KT_SC_CO_REFLEX_NOTE } from "./reflex";
import { KT_SC_CO_BRAIN_NOTE } from "./brain";
import { KT_SC_CO_PLANTS_NOTE } from "./plants";
import { KT_SC_CO_HORMONES_NOTE } from "./hormones";

export { KT_SC_CO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-co-` here and `ktsco-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_CO_NOTES: Record<string, SubtopicNote> = {
  "kts-co-neurons": KT_SC_CO_NEURONS_NOTE,
  "kts-co-reflex": KT_SC_CO_REFLEX_NOTE,
  "kts-co-brain": KT_SC_CO_BRAIN_NOTE,
  "kts-co-plants": KT_SC_CO_PLANTS_NOTE,
  "kts-co-hormones": KT_SC_CO_HORMONES_NOTE,
};

export const KT_SC_CO_SLUGS = Object.keys(KT_SC_CO_NOTES);
