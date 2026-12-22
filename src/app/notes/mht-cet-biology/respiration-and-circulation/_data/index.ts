import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_RC_ORGANS_NOTE } from "./organs";
import { CET_BI_RC_RESPIRATORY_SYSTEM_NOTE } from "./respiratory-system";
import { CET_BI_RC_MECHANISM_NOTE } from "./mechanism";
import { CET_BI_RC_REGULATION_NOTE } from "./regulation";
import { CET_BI_RC_DISORDERS_NOTE } from "./disorders";
import { CET_BI_RC_TRANSPORTATION_NOTE } from "./transportation";
import { CET_BI_RC_CIRCULATION_ANIMALS_NOTE } from "./circulation-animals";
import { CET_BI_RC_HUMAN_CIRCULATORY_NOTE } from "./human-circulatory";
import { CET_BI_RC_RBC_NOTE } from "./rbc";
import { CET_BI_RC_WBC_NOTE } from "./wbc";
import { CET_BI_RC_PLATELETS_NOTE } from "./platelets";
import { CET_BI_RC_HEART_NOTE } from "./heart";
import { CET_BI_RC_WORKING_NOTE } from "./working";
import { CET_BI_RC_VESSELS_NOTE } from "./vessels";
import { CET_BI_RC_BP_NOTE } from "./bp";
import { CET_BI_RC_ECG_NOTE } from "./ecg";
import { CET_BI_RC_LYMPH_NOTE } from "./lymph";

export { CET_BI_RC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/respiration-and-circulation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-rc-` here and `cetbrc-` on concept slugs.
 *
 * 17 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_RC_NOTES: Record<string, SubtopicNote> = {
  "cetb-rc-organs": CET_BI_RC_ORGANS_NOTE,
  "cetb-rc-respiratory-system": CET_BI_RC_RESPIRATORY_SYSTEM_NOTE,
  "cetb-rc-mechanism": CET_BI_RC_MECHANISM_NOTE,
  "cetb-rc-regulation": CET_BI_RC_REGULATION_NOTE,
  "cetb-rc-disorders": CET_BI_RC_DISORDERS_NOTE,
  "cetb-rc-transportation": CET_BI_RC_TRANSPORTATION_NOTE,
  "cetb-rc-circulation-animals": CET_BI_RC_CIRCULATION_ANIMALS_NOTE,
  "cetb-rc-human-circulatory": CET_BI_RC_HUMAN_CIRCULATORY_NOTE,
  "cetb-rc-rbc": CET_BI_RC_RBC_NOTE,
  "cetb-rc-wbc": CET_BI_RC_WBC_NOTE,
  "cetb-rc-platelets": CET_BI_RC_PLATELETS_NOTE,
  "cetb-rc-heart": CET_BI_RC_HEART_NOTE,
  "cetb-rc-working": CET_BI_RC_WORKING_NOTE,
  "cetb-rc-vessels": CET_BI_RC_VESSELS_NOTE,
  "cetb-rc-bp": CET_BI_RC_BP_NOTE,
  "cetb-rc-ecg": CET_BI_RC_ECG_NOTE,
  "cetb-rc-lymph": CET_BI_RC_LYMPH_NOTE,
};

export const CET_BI_RC_SLUGS = Object.keys(CET_BI_RC_NOTES);
