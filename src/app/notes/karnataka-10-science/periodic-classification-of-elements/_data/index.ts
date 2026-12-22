import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_PC_MENDELEEV_NOTE } from "./mendeleev";
import { KT_SC_PC_MODERN_NOTE } from "./modern";
import { KT_SC_PC_TRENDS_NOTE } from "./trends";

export { KT_SC_PC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/periodic-classification-of-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-pc-` here and `ktspc-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_PC_NOTES: Record<string, SubtopicNote> = {
  "kts-pc-mendeleev": KT_SC_PC_MENDELEEV_NOTE,
  "kts-pc-modern": KT_SC_PC_MODERN_NOTE,
  "kts-pc-trends": KT_SC_PC_TRENDS_NOTE,
};

export const KT_SC_PC_SLUGS = Object.keys(KT_SC_PC_NOTES);
