import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_AB_PROPERTIES_NOTE } from "./properties";
import { KT_SC_AB_REACTIONS_NOTE } from "./reactions";
import { KT_SC_AB_PH_NOTE } from "./ph";
import { KT_SC_AB_SALTS_NOTE } from "./salts";
import { KT_SC_AB_CRYSTALS_NOTE } from "./crystals";

export { KT_SC_AB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/acids-bases-and-salts/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-ab-` here and `ktsab-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_AB_NOTES: Record<string, SubtopicNote> = {
  "kts-ab-properties": KT_SC_AB_PROPERTIES_NOTE,
  "kts-ab-reactions": KT_SC_AB_REACTIONS_NOTE,
  "kts-ab-ph": KT_SC_AB_PH_NOTE,
  "kts-ab-salts": KT_SC_AB_SALTS_NOTE,
  "kts-ab-crystals": KT_SC_AB_CRYSTALS_NOTE,
};

export const KT_SC_AB_SLUGS = Object.keys(KT_SC_AB_NOTES);
