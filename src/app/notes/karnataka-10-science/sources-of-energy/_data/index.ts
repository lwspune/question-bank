import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_SE_CONVENTIONAL_NOTE } from "./conventional";
import { KT_SC_SE_NONCONVENTIONAL_NOTE } from "./nonconventional";

export { KT_SC_SE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/sources-of-energy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-se-` here and `ktsse-` on concept slugs.
 *
 * 2 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_SE_NOTES: Record<string, SubtopicNote> = {
  "kts-se-conventional": KT_SC_SE_CONVENTIONAL_NOTE,
  "kts-se-nonconventional": KT_SC_SE_NONCONVENTIONAL_NOTE,
};

export const KT_SC_SE_SLUGS = Object.keys(KT_SC_SE_NOTES);
