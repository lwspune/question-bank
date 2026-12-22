import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_CR_BALANCING_NOTE } from "./balancing";
import { KT_SC_CR_COMBINATION_NOTE } from "./combination";
import { KT_SC_CR_DISPLACEMENT_NOTE } from "./displacement";
import { KT_SC_CR_REDOX_NOTE } from "./redox";
import { KT_SC_CR_RANCIDITY_NOTE } from "./rancidity";

export { KT_SC_CR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/chemical-reactions-and-equations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-cr-` here and `ktscr-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_CR_NOTES: Record<string, SubtopicNote> = {
  "kts-cr-balancing": KT_SC_CR_BALANCING_NOTE,
  "kts-cr-combination": KT_SC_CR_COMBINATION_NOTE,
  "kts-cr-displacement": KT_SC_CR_DISPLACEMENT_NOTE,
  "kts-cr-redox": KT_SC_CR_REDOX_NOTE,
  "kts-cr-rancidity": KT_SC_CR_RANCIDITY_NOTE,
};

export const KT_SC_CR_SLUGS = Object.keys(KT_SC_CR_NOTES);
