import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_RP_VARIATION_NOTE } from "./variation";
import { CT_SC_RP_ASEXUAL_NOTE } from "./asexual";
import { CT_SC_RP_PLANTS_NOTE } from "./plants";
import { CT_SC_RP_HUMAN_NOTE } from "./human";

export { CT_SC_RP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/how-do-organisms-reproduce/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-rp-` here and `ctsrp-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_RP_NOTES: Record<string, SubtopicNote> = {
  "cts-rp-variation": CT_SC_RP_VARIATION_NOTE,
  "cts-rp-asexual": CT_SC_RP_ASEXUAL_NOTE,
  "cts-rp-plants": CT_SC_RP_PLANTS_NOTE,
  "cts-rp-human": CT_SC_RP_HUMAN_NOTE,
};

export const CT_SC_RP_SLUGS = Object.keys(CT_SC_RP_NOTES);
