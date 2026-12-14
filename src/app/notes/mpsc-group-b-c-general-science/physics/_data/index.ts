import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_PH_LIGHT_NOTE } from "./light";
import { MPSCG_PH_SOUND_NOTE } from "./sound";
import { MPSCG_PH_ELECTRICITY_NOTE } from "./electricity";
import { MPSCG_PH_HEAT_AND_ENERGY_NOTE } from "./heat-and-energy";
import { MPSCG_PH_NUCLEAR_NOTE } from "./nuclear";

export { MPSCG_PHYSICS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-general-science/physics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-ph-` here and `mpscgph-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/physics.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_PHYSICS_NOTES: Record<string, SubtopicNote> = {
  "mpscg-ph-light": MPSCG_PH_LIGHT_NOTE,
  "mpscg-ph-sound": MPSCG_PH_SOUND_NOTE,
  "mpscg-ph-electricity": MPSCG_PH_ELECTRICITY_NOTE,
  "mpscg-ph-heat-and-energy": MPSCG_PH_HEAT_AND_ENERGY_NOTE,
  "mpscg-ph-nuclear": MPSCG_PH_NUCLEAR_NOTE,
};

export const MPSCG_PHYSICS_SLUGS = Object.keys(MPSCG_PHYSICS_NOTES);
