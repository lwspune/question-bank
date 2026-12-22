import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_CC_BONDING_NOTE } from "./bonding";
import { KT_SC_CC_SATURATION_NOTE } from "./saturation";
import { KT_SC_CC_SERIES_NOTE } from "./series";
import { KT_SC_CC_REACTIONS_NOTE } from "./reactions";
import { KT_SC_CC_ETHANOL_NOTE } from "./ethanol";
import { KT_SC_CC_CLEANSING_NOTE } from "./cleansing";

export { KT_SC_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/carbon-and-its-compounds/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-cc-` here and `ktscc-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_CC_NOTES: Record<string, SubtopicNote> = {
  "kts-cc-bonding": KT_SC_CC_BONDING_NOTE,
  "kts-cc-saturation": KT_SC_CC_SATURATION_NOTE,
  "kts-cc-series": KT_SC_CC_SERIES_NOTE,
  "kts-cc-reactions": KT_SC_CC_REACTIONS_NOTE,
  "kts-cc-ethanol": KT_SC_CC_ETHANOL_NOTE,
  "kts-cc-cleansing": KT_SC_CC_CLEANSING_NOTE,
};

export const KT_SC_CC_SLUGS = Object.keys(KT_SC_CC_NOTES);
