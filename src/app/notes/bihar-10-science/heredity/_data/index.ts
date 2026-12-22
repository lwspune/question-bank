import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_HE_TRAITS_NOTE } from "./traits";
import { BT_SC_HE_DNA_NOTE } from "./dna";
import { BT_SC_HE_CHROMOSOMES_NOTE } from "./chromosomes";
import { BT_SC_HE_EVOLUTION_NOTE } from "./evolution";

export { BT_SC_HE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/heredity/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-he-` here and `btshe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_HE_NOTES: Record<string, SubtopicNote> = {
  "bts-he-traits": BT_SC_HE_TRAITS_NOTE,
  "bts-he-dna": BT_SC_HE_DNA_NOTE,
  "bts-he-chromosomes": BT_SC_HE_CHROMOSOMES_NOTE,
  "bts-he-evolution": BT_SC_HE_EVOLUTION_NOTE,
};

export const BT_SC_HE_SLUGS = Object.keys(BT_SC_HE_NOTES);
