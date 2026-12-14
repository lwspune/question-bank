import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_PH_LIGHT_NOTE } from "./light";
import { MPSCS_PH_SOUND_NOTE } from "./sound";
import { MPSCS_PH_EM_WAVES_NOTE } from "./em-waves";
import { MPSCS_PH_SPACE_NOTE } from "./space";
import { MPSCS_PH_MECHANICS_NOTE } from "./mechanics";
import { MPSCS_PH_MATTER_HEAT_NOTE } from "./matter-heat";
import { MPSCS_PH_ELECTRICITY_NOTE } from "./electricity";
import { MPSCS_PH_NUCLEAR_NOTE } from "./nuclear";

export { MPSCS_PHYSICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-general-science/physics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ph-` here and `mpscsph-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/physics.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_PHYSICS_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ph-light": MPSCS_PH_LIGHT_NOTE,
  "mpscs-ph-sound": MPSCS_PH_SOUND_NOTE,
  "mpscs-ph-em-waves": MPSCS_PH_EM_WAVES_NOTE,
  "mpscs-ph-space": MPSCS_PH_SPACE_NOTE,
  "mpscs-ph-mechanics": MPSCS_PH_MECHANICS_NOTE,
  "mpscs-ph-matter-heat": MPSCS_PH_MATTER_HEAT_NOTE,
  "mpscs-ph-electricity": MPSCS_PH_ELECTRICITY_NOTE,
  "mpscs-ph-nuclear": MPSCS_PH_NUCLEAR_NOTE,
};

export const MPSCS_PHYSICS_SLUGS = Object.keys(MPSCS_PHYSICS_NOTES);
