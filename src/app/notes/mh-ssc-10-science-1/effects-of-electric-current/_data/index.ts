import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_EE_POWER_NOTE } from "./power";
import { SSC_S1_EE_HEATING_NOTE } from "./heating";
import { SSC_S1_EE_DOMESTIC_NOTE } from "./domestic";
import { SSC_S1_EE_MAGNETIC_NOTE } from "./magnetic";
import { SSC_S1_EE_INDUCTION_NOTE } from "./induction";

export { SSC_S1_EE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/effects-of-electric-current/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-ee-` here and `ss1ee-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_EE_NOTES: Record<string, SubtopicNote> = {
  "ss1-ee-power": SSC_S1_EE_POWER_NOTE,
  "ss1-ee-heating": SSC_S1_EE_HEATING_NOTE,
  "ss1-ee-domestic": SSC_S1_EE_DOMESTIC_NOTE,
  "ss1-ee-magnetic": SSC_S1_EE_MAGNETIC_NOTE,
  "ss1-ee-induction": SSC_S1_EE_INDUCTION_NOTE,
};

export const SSC_S1_EE_SLUGS = Object.keys(SSC_S1_EE_NOTES);
