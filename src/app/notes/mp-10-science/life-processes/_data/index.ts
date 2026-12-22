import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_LP_INTRO_NOTE } from "./intro";
import { MT_SC_LP_AUTOTROPHIC_NOTE } from "./autotrophic";
import { MT_SC_LP_HETEROTROPHIC_NOTE } from "./heterotrophic";
import { MT_SC_LP_RESPIRATION_NOTE } from "./respiration";
import { MT_SC_LP_BLOOD_NOTE } from "./blood";
import { MT_SC_LP_PLANT_TRANSPORT_NOTE } from "./plant-transport";
import { MT_SC_LP_EXCRETION_NOTE } from "./excretion";

export { MT_SC_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/life-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-lp-` here and `mtslp-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_LP_NOTES: Record<string, SubtopicNote> = {
  "mts-lp-intro": MT_SC_LP_INTRO_NOTE,
  "mts-lp-autotrophic": MT_SC_LP_AUTOTROPHIC_NOTE,
  "mts-lp-heterotrophic": MT_SC_LP_HETEROTROPHIC_NOTE,
  "mts-lp-respiration": MT_SC_LP_RESPIRATION_NOTE,
  "mts-lp-blood": MT_SC_LP_BLOOD_NOTE,
  "mts-lp-plant-transport": MT_SC_LP_PLANT_TRANSPORT_NOTE,
  "mts-lp-excretion": MT_SC_LP_EXCRETION_NOTE,
};

export const MT_SC_LP_SLUGS = Object.keys(MT_SC_LP_NOTES);
