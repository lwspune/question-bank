import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_RP_VARIATION_NOTE } from "./variation";
import { BT_SC_RP_ASEXUAL_NOTE } from "./asexual";
import { BT_SC_RP_FLOWER_NOTE } from "./flower";
import { BT_SC_RP_HUMAN_NOTE } from "./human";

export { BT_SC_RP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/how-do-organisms-reproduce/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-rp-` here and `btsrp-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_RP_NOTES: Record<string, SubtopicNote> = {
  "bts-rp-variation": BT_SC_RP_VARIATION_NOTE,
  "bts-rp-asexual": BT_SC_RP_ASEXUAL_NOTE,
  "bts-rp-flower": BT_SC_RP_FLOWER_NOTE,
  "bts-rp-human": BT_SC_RP_HUMAN_NOTE,
};

export const BT_SC_RP_SLUGS = Object.keys(BT_SC_RP_NOTES);
