import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_RP_VARIATION_NOTE } from "./variation";
import { UT_SC_RP_ASEXUAL_NOTE } from "./asexual";
import { UT_SC_RP_FLOWER_NOTE } from "./flower";
import { UT_SC_RP_HUMAN_NOTE } from "./human";

export { UT_SC_RP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/how-do-organisms-reproduce/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-rp-` here and `utsrp-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_RP_NOTES: Record<string, SubtopicNote> = {
  "uts-rp-variation": UT_SC_RP_VARIATION_NOTE,
  "uts-rp-asexual": UT_SC_RP_ASEXUAL_NOTE,
  "uts-rp-flower": UT_SC_RP_FLOWER_NOTE,
  "uts-rp-human": UT_SC_RP_HUMAN_NOTE,
};

export const UT_SC_RP_SLUGS = Object.keys(UT_SC_RP_NOTES);
