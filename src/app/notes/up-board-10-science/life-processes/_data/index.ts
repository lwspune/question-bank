import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_LP_INTRO_NOTE } from "./intro";
import { UT_SC_LP_AUTOTROPHIC_NOTE } from "./autotrophic";
import { UT_SC_LP_DIGESTION_NOTE } from "./digestion";
import { UT_SC_LP_RESPIRATION_NOTE } from "./respiration";
import { UT_SC_LP_BLOOD_NOTE } from "./blood";
import { UT_SC_LP_PLANT_TRANSPORT_NOTE } from "./plant-transport";
import { UT_SC_LP_EXCRETION_NOTE } from "./excretion";

export { UT_SC_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/life-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-lp-` here and `utslp-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_LP_NOTES: Record<string, SubtopicNote> = {
  "uts-lp-intro": UT_SC_LP_INTRO_NOTE,
  "uts-lp-autotrophic": UT_SC_LP_AUTOTROPHIC_NOTE,
  "uts-lp-digestion": UT_SC_LP_DIGESTION_NOTE,
  "uts-lp-respiration": UT_SC_LP_RESPIRATION_NOTE,
  "uts-lp-blood": UT_SC_LP_BLOOD_NOTE,
  "uts-lp-plant-transport": UT_SC_LP_PLANT_TRANSPORT_NOTE,
  "uts-lp-excretion": UT_SC_LP_EXCRETION_NOTE,
};

export const UT_SC_LP_SLUGS = Object.keys(UT_SC_LP_NOTES);
