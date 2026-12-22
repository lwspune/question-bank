import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_HA_CLASSIFICATION_NOTE } from "./classification";
import { RJ_CH_HA_BOND_NOTE } from "./bond";
import { RJ_CH_HA_PREPARATION_NOTE } from "./preparation";
import { RJ_CH_HA_REACTIONS_NOTE } from "./reactions";
import { RJ_CH_HA_POLYHALOGEN_NOTE } from "./polyhalogen";

export { RJ_CH_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/haloalkanes-and-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-ha-` here and `rjcha-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_HA_NOTES: Record<string, SubtopicNote> = {
  "rjc-ha-classification": RJ_CH_HA_CLASSIFICATION_NOTE,
  "rjc-ha-bond": RJ_CH_HA_BOND_NOTE,
  "rjc-ha-preparation": RJ_CH_HA_PREPARATION_NOTE,
  "rjc-ha-reactions": RJ_CH_HA_REACTIONS_NOTE,
  "rjc-ha-polyhalogen": RJ_CH_HA_POLYHALOGEN_NOTE,
};

export const RJ_CH_HA_SLUGS = Object.keys(RJ_CH_HA_NOTES);
