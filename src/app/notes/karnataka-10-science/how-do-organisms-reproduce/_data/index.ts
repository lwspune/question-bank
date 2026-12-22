import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_RP_VARIATION_NOTE } from "./variation";
import { KT_SC_RP_ASEXUAL_NOTE } from "./asexual";
import { KT_SC_RP_FLOWERS_NOTE } from "./flowers";
import { KT_SC_RP_HUMAN_NOTE } from "./human";

export { KT_SC_RP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/how-do-organisms-reproduce/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-rp-` here and `ktsrp-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_RP_NOTES: Record<string, SubtopicNote> = {
  "kts-rp-variation": KT_SC_RP_VARIATION_NOTE,
  "kts-rp-asexual": KT_SC_RP_ASEXUAL_NOTE,
  "kts-rp-flowers": KT_SC_RP_FLOWERS_NOTE,
  "kts-rp-human": KT_SC_RP_HUMAN_NOTE,
};

export const KT_SC_RP_SLUGS = Object.keys(KT_SC_RP_NOTES);
