import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_LP_INTRO_NOTE } from "./intro";
import { CT_SC_LP_AUTOTROPHIC_NOTE } from "./autotrophic";
import { CT_SC_LP_DIGESTION_NOTE } from "./digestion";
import { CT_SC_LP_RESPIRATION_NOTE } from "./respiration";
import { CT_SC_LP_BLOOD_NOTE } from "./blood";
import { CT_SC_LP_TRANSPORT_NOTE } from "./plant-transport";
import { CT_SC_LP_EXCRETION_NOTE } from "./excretion";

export { CT_SC_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/life-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-lp-` here and `ctslp-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_LP_NOTES: Record<string, SubtopicNote> = {
  "cts-lp-intro": CT_SC_LP_INTRO_NOTE,
  "cts-lp-autotrophic": CT_SC_LP_AUTOTROPHIC_NOTE,
  "cts-lp-digestion": CT_SC_LP_DIGESTION_NOTE,
  "cts-lp-respiration": CT_SC_LP_RESPIRATION_NOTE,
  "cts-lp-blood": CT_SC_LP_BLOOD_NOTE,
  "cts-lp-plant-transport": CT_SC_LP_TRANSPORT_NOTE,
  "cts-lp-excretion": CT_SC_LP_EXCRETION_NOTE,
};

export const CT_SC_LP_SLUGS = Object.keys(CT_SC_LP_NOTES);
