import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_HA_PREP_NOTE } from "./prep";
import { KA_CH_HA_PHYSICAL_NOTE } from "./physical";
import { KA_CH_HA_REACTIONS_NOTE } from "./reactions";
import { KA_CH_HA_POLYHALOGEN_NOTE } from "./polyhalogen";

export { KA_CH_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/haloalkanes-and-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-ha-` here and `kacha-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_HA_NOTES: Record<string, SubtopicNote> = {
  "kac-ha-prep": KA_CH_HA_PREP_NOTE,
  "kac-ha-physical": KA_CH_HA_PHYSICAL_NOTE,
  "kac-ha-reactions": KA_CH_HA_REACTIONS_NOTE,
  "kac-ha-polyhalogen": KA_CH_HA_POLYHALOGEN_NOTE,
};

export const KA_CH_HA_SLUGS = Object.keys(KA_CH_HA_NOTES);
