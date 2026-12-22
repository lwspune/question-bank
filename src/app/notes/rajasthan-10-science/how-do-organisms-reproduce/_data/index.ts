import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_RP_VARIATION_NOTE } from "./variation";
import { RT_SC_RP_ASEXUAL_NOTE } from "./asexual";
import { RT_SC_RP_FLOWER_NOTE } from "./flower";
import { RT_SC_RP_HUMAN_NOTE } from "./human";

export { RT_SC_RP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/how-do-organisms-reproduce/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-rp-` here and `rtsrp-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_RP_NOTES: Record<string, SubtopicNote> = {
  "rts-rp-variation": RT_SC_RP_VARIATION_NOTE,
  "rts-rp-asexual": RT_SC_RP_ASEXUAL_NOTE,
  "rts-rp-flower": RT_SC_RP_FLOWER_NOTE,
  "rts-rp-human": RT_SC_RP_HUMAN_NOTE,
};

export const RT_SC_RP_SLUGS = Object.keys(RT_SC_RP_NOTES);
