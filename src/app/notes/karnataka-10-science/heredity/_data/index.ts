import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_HE_VARIATION_NOTE } from "./variation";
import { KT_SC_HE_MENDEL_NOTE } from "./mendel";
import { KT_SC_HE_GENES_NOTE } from "./genes";
import { KT_SC_HE_SEX_NOTE } from "./sex";
import { KT_SC_HE_EVOLUTION_NOTE } from "./evolution";

export { KT_SC_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/heredity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-he-` here and `ktshe-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_HE_NOTES: Record<string, SubtopicNote> = {
  "kts-he-variation": KT_SC_HE_VARIATION_NOTE,
  "kts-he-mendel": KT_SC_HE_MENDEL_NOTE,
  "kts-he-genes": KT_SC_HE_GENES_NOTE,
  "kts-he-sex": KT_SC_HE_SEX_NOTE,
  "kts-he-evolution": KT_SC_HE_EVOLUTION_NOTE,
};

export const KT_SC_HE_SLUGS = Object.keys(KT_SC_HE_NOTES);
