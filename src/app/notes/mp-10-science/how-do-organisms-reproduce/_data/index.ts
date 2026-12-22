import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_RP_ASEXUAL_NOTE } from "./asexual";
import { MT_SC_RP_FLOWER_NOTE } from "./flower";
import { MT_SC_RP_HUMAN_NOTE } from "./human";

export { MT_SC_RP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/how-do-organisms-reproduce/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-rp-` here and `mtsrp-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_RP_NOTES: Record<string, SubtopicNote> = {
  "mts-rp-asexual": MT_SC_RP_ASEXUAL_NOTE,
  "mts-rp-flower": MT_SC_RP_FLOWER_NOTE,
  "mts-rp-human": MT_SC_RP_HUMAN_NOTE,
};

export const MT_SC_RP_SLUGS = Object.keys(MT_SC_RP_NOTES);
