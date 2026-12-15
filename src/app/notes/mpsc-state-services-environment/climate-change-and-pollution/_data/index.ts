import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_CC_WARMING_NOTE } from "./warming";
import { MPSCS_CC_OZONE_NOTE } from "./ozone";
import { MPSCS_CC_POLLUTION_NOTE } from "./pollution";

export { MPSCS_CLIMATE_CHANGE_AND_POLLUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-environment/climate-change-and-pollution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-cc-` here and `mpscscc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/climate-change-and-pollution.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_CLIMATE_CHANGE_AND_POLLUTION_NOTES: Record<string, SubtopicNote> = {
  "mpscs-cc-warming": MPSCS_CC_WARMING_NOTE,
  "mpscs-cc-ozone": MPSCS_CC_OZONE_NOTE,
  "mpscs-cc-pollution": MPSCS_CC_POLLUTION_NOTE,
};

export const MPSCS_CLIMATE_CHANGE_AND_POLLUTION_SLUGS = Object.keys(MPSCS_CLIMATE_CHANGE_AND_POLLUTION_NOTES);
