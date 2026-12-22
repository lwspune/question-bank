import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_LP_PHOTOSYNTHESIS_NOTE } from "./photosynthesis";
import { KT_SC_LP_DIGESTION_NOTE } from "./digestion";
import { KT_SC_LP_RESPIRATION_NOTE } from "./respiration";
import { KT_SC_LP_CIRCULATION_NOTE } from "./circulation";
import { KT_SC_LP_TRANSPORT_NOTE } from "./transport";
import { KT_SC_LP_EXCRETION_NOTE } from "./excretion";

export { KT_SC_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/life-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-lp-` here and `ktslp-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_LP_NOTES: Record<string, SubtopicNote> = {
  "kts-lp-photosynthesis": KT_SC_LP_PHOTOSYNTHESIS_NOTE,
  "kts-lp-digestion": KT_SC_LP_DIGESTION_NOTE,
  "kts-lp-respiration": KT_SC_LP_RESPIRATION_NOTE,
  "kts-lp-circulation": KT_SC_LP_CIRCULATION_NOTE,
  "kts-lp-transport": KT_SC_LP_TRANSPORT_NOTE,
  "kts-lp-excretion": KT_SC_LP_EXCRETION_NOTE,
};

export const KT_SC_LP_SLUGS = Object.keys(KT_SC_LP_NOTES);
