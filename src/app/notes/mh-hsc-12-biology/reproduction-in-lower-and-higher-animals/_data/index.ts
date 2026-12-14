import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_RA_ASEXUAL_NOTE } from "./asexual";
import { HSC_BI_RA_SEXUAL_NOTE } from "./sexual";
import { HSC_BI_RA_MENSTRUAL_NOTE } from "./menstrual";
import { HSC_BI_RA_GAMETOGENESIS_NOTE } from "./gametogenesis";
import { HSC_BI_RA_FERTILIZATION_NOTE } from "./fertilization";
import { HSC_BI_RA_EMBRYONIC_NOTE } from "./embryonic";
import { HSC_BI_RA_PREGNANCY_NOTE } from "./pregnancy";
import { HSC_BI_RA_PLACENTA_NOTE } from "./placenta";
import { HSC_BI_RA_PARTURITION_NOTE } from "./parturition";
import { HSC_BI_RA_LACTATION_NOTE } from "./lactation";
import { HSC_BI_RA_HEALTH_NOTE } from "./health";
import { HSC_BI_RA_BIRTH_CONTROL_NOTE } from "./birth-control";
import { HSC_BI_RA_STDS_NOTE } from "./stds";
import { HSC_BI_RA_INFERTILITY_NOTE } from "./infertility";

export { HSC_BI_RA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/reproduction-in-lower-and-higher-animals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-ra-` here and `hscbra-` on concept slugs.
 *
 * 14 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_RA_NOTES: Record<string, SubtopicNote> = {
  "hscb-ra-asexual": HSC_BI_RA_ASEXUAL_NOTE,
  "hscb-ra-sexual": HSC_BI_RA_SEXUAL_NOTE,
  "hscb-ra-menstrual": HSC_BI_RA_MENSTRUAL_NOTE,
  "hscb-ra-gametogenesis": HSC_BI_RA_GAMETOGENESIS_NOTE,
  "hscb-ra-fertilization": HSC_BI_RA_FERTILIZATION_NOTE,
  "hscb-ra-embryonic": HSC_BI_RA_EMBRYONIC_NOTE,
  "hscb-ra-pregnancy": HSC_BI_RA_PREGNANCY_NOTE,
  "hscb-ra-placenta": HSC_BI_RA_PLACENTA_NOTE,
  "hscb-ra-parturition": HSC_BI_RA_PARTURITION_NOTE,
  "hscb-ra-lactation": HSC_BI_RA_LACTATION_NOTE,
  "hscb-ra-health": HSC_BI_RA_HEALTH_NOTE,
  "hscb-ra-birth-control": HSC_BI_RA_BIRTH_CONTROL_NOTE,
  "hscb-ra-stds": HSC_BI_RA_STDS_NOTE,
  "hscb-ra-infertility": HSC_BI_RA_INFERTILITY_NOTE,
};

export const HSC_BI_RA_SLUGS = Object.keys(HSC_BI_RA_NOTES);
