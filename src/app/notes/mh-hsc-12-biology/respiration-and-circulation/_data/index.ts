import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_RC_ORGANS_NOTE } from "./organs";
import { HSC_BI_RC_RESPIRATORY_SYSTEM_NOTE } from "./respiratory-system";
import { HSC_BI_RC_MECHANISM_NOTE } from "./mechanism";
import { HSC_BI_RC_MODIFIED_NOTE } from "./modified";
import { HSC_BI_RC_DISORDERS_NOTE } from "./disorders";
import { HSC_BI_RC_TRANSPORTATION_NOTE } from "./transportation";
import { HSC_BI_RC_CIRCULATION_ANIMALS_NOTE } from "./circulation-animals";
import { HSC_BI_RC_HUMAN_CIRCULATORY_NOTE } from "./human-circulatory";
import { HSC_BI_RC_RBC_NOTE } from "./rbc";
import { HSC_BI_RC_WBC_NOTE } from "./wbc";
import { HSC_BI_RC_PLATELETS_NOTE } from "./platelets";
import { HSC_BI_RC_HEART_NOTE } from "./heart";
import { HSC_BI_RC_WORKING_NOTE } from "./working";
import { HSC_BI_RC_VESSELS_NOTE } from "./vessels";
import { HSC_BI_RC_BP_NOTE } from "./bp";
import { HSC_BI_RC_ECG_NOTE } from "./ecg";
import { HSC_BI_RC_LYMPH_NOTE } from "./lymph";

export { HSC_BI_RC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/respiration-and-circulation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-rc-` here and `hscbrc-` on concept slugs.
 *
 * 17 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_RC_NOTES: Record<string, SubtopicNote> = {
  "hscb-rc-organs": HSC_BI_RC_ORGANS_NOTE,
  "hscb-rc-respiratory-system": HSC_BI_RC_RESPIRATORY_SYSTEM_NOTE,
  "hscb-rc-mechanism": HSC_BI_RC_MECHANISM_NOTE,
  "hscb-rc-modified": HSC_BI_RC_MODIFIED_NOTE,
  "hscb-rc-disorders": HSC_BI_RC_DISORDERS_NOTE,
  "hscb-rc-transportation": HSC_BI_RC_TRANSPORTATION_NOTE,
  "hscb-rc-circulation-animals": HSC_BI_RC_CIRCULATION_ANIMALS_NOTE,
  "hscb-rc-human-circulatory": HSC_BI_RC_HUMAN_CIRCULATORY_NOTE,
  "hscb-rc-rbc": HSC_BI_RC_RBC_NOTE,
  "hscb-rc-wbc": HSC_BI_RC_WBC_NOTE,
  "hscb-rc-platelets": HSC_BI_RC_PLATELETS_NOTE,
  "hscb-rc-heart": HSC_BI_RC_HEART_NOTE,
  "hscb-rc-working": HSC_BI_RC_WORKING_NOTE,
  "hscb-rc-vessels": HSC_BI_RC_VESSELS_NOTE,
  "hscb-rc-bp": HSC_BI_RC_BP_NOTE,
  "hscb-rc-ecg": HSC_BI_RC_ECG_NOTE,
  "hscb-rc-lymph": HSC_BI_RC_LYMPH_NOTE,
};

export const HSC_BI_RC_SLUGS = Object.keys(HSC_BI_RC_NOTES);
