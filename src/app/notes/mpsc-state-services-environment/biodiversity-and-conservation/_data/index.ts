import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_BC_THREATS_NOTE } from "./threats";
import { MPSCS_BC_SPECIES_NOTE } from "./species";
import { MPSCS_BC_PROTECTED_NOTE } from "./protected";

export { MPSCS_BIODIVERSITY_AND_CONSERVATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-environment/biodiversity-and-conservation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-bc-` here and `mpscsbc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/biodiversity-and-conservation.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_BIODIVERSITY_AND_CONSERVATION_NOTES: Record<string, SubtopicNote> = {
  "mpscs-bc-threats": MPSCS_BC_THREATS_NOTE,
  "mpscs-bc-species": MPSCS_BC_SPECIES_NOTE,
  "mpscs-bc-protected": MPSCS_BC_PROTECTED_NOTE,
};

export const MPSCS_BIODIVERSITY_AND_CONSERVATION_SLUGS = Object.keys(MPSCS_BIODIVERSITY_AND_CONSERVATION_NOTES);
