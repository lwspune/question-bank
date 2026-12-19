import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_HA_CLASSIFICATION_NOTE } from "./classification";
import { BH_CH_HA_NOMENCLATURE_NOTE } from "./nomenclature";
import { BH_CH_HA_PHYSICAL_NOTE } from "./physical";
import { BH_CH_HA_REACTIONS_NOTE } from "./reactions";
import { BH_CH_HA_POLYHALOGEN_NOTE } from "./polyhalogen";

export { BH_CH_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/haloalkanes-and-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-ha-` here and `bhcha-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_HA_NOTES: Record<string, SubtopicNote> = {
  "bhc-ha-classification": BH_CH_HA_CLASSIFICATION_NOTE,
  "bhc-ha-nomenclature": BH_CH_HA_NOMENCLATURE_NOTE,
  "bhc-ha-physical": BH_CH_HA_PHYSICAL_NOTE,
  "bhc-ha-reactions": BH_CH_HA_REACTIONS_NOTE,
  "bhc-ha-polyhalogen": BH_CH_HA_POLYHALOGEN_NOTE,
};

export const BH_CH_HA_SLUGS = Object.keys(BH_CH_HA_NOTES);
