import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_CH_ATOMS_NOTE } from "./atoms";
import { MPSCS_CH_BONDING_NOTE } from "./bonding";
import { MPSCS_CH_MOLES_NOTE } from "./moles";
import { MPSCS_CH_REACTIONS_NOTE } from "./reactions";
import { MPSCS_CH_ACIDS_NOTE } from "./acids";
import { MPSCS_CH_MIXTURES_NOTE } from "./mixtures";
import { MPSCS_CH_CARBON_METALS_NOTE } from "./carbon-metals";
import { MPSCS_CH_EVERYDAY_NOTE } from "./everyday";
import { MPSCS_CH_BIOMOLECULES_NOTE } from "./biomolecules";

export { MPSCS_CHEMISTRY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-general-science/chemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ch-` here and `mpscsch-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/chemistry.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_CHEMISTRY_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ch-atoms": MPSCS_CH_ATOMS_NOTE,
  "mpscs-ch-bonding": MPSCS_CH_BONDING_NOTE,
  "mpscs-ch-moles": MPSCS_CH_MOLES_NOTE,
  "mpscs-ch-reactions": MPSCS_CH_REACTIONS_NOTE,
  "mpscs-ch-acids": MPSCS_CH_ACIDS_NOTE,
  "mpscs-ch-mixtures": MPSCS_CH_MIXTURES_NOTE,
  "mpscs-ch-carbon-metals": MPSCS_CH_CARBON_METALS_NOTE,
  "mpscs-ch-everyday": MPSCS_CH_EVERYDAY_NOTE,
  "mpscs-ch-biomolecules": MPSCS_CH_BIOMOLECULES_NOTE,
};

export const MPSCS_CHEMISTRY_SLUGS = Object.keys(MPSCS_CHEMISTRY_NOTES);
