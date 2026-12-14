import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_CH_ATOMS_NOTE } from "./atoms";
import { MPSCG_CH_BONDING_NOTE } from "./bonding";
import { MPSCG_CH_METALS_NOTE } from "./metals";
import { MPSCG_CH_REACTIONS_NOTE } from "./reactions";
import { MPSCG_CH_EVERYDAY_NOTE } from "./everyday";

export { MPSCG_CHEMISTRY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-general-science/chemistry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-ch-` here and `mpscgch-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/chemistry.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_CHEMISTRY_NOTES: Record<string, SubtopicNote> = {
  "mpscg-ch-atoms": MPSCG_CH_ATOMS_NOTE,
  "mpscg-ch-bonding": MPSCG_CH_BONDING_NOTE,
  "mpscg-ch-metals": MPSCG_CH_METALS_NOTE,
  "mpscg-ch-reactions": MPSCG_CH_REACTIONS_NOTE,
  "mpscg-ch-everyday": MPSCG_CH_EVERYDAY_NOTE,
};

export const MPSCG_CHEMISTRY_SLUGS = Object.keys(MPSCG_CHEMISTRY_NOTES);
