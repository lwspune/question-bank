import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_HA_ALKYL_NOTE } from "./alkyl";
import { MP_CH_HA_ARYL_NOTE } from "./aryl";
import { MP_CH_HA_PROPERTIES_NOTE } from "./properties";
import { MP_CH_HA_REACTIONS_NOTE } from "./reactions";
import { MP_CH_HA_POLYHALOGEN_NOTE } from "./polyhalogen";

export { MP_CH_HA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/haloalkanes-and-haloarenes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-ha-` here and `mpcha-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_HA_NOTES: Record<string, SubtopicNote> = {
  "mpc-ha-alkyl": MP_CH_HA_ALKYL_NOTE,
  "mpc-ha-aryl": MP_CH_HA_ARYL_NOTE,
  "mpc-ha-properties": MP_CH_HA_PROPERTIES_NOTE,
  "mpc-ha-reactions": MP_CH_HA_REACTIONS_NOTE,
  "mpc-ha-polyhalogen": MP_CH_HA_POLYHALOGEN_NOTE,
};

export const MP_CH_HA_SLUGS = Object.keys(MP_CH_HA_NOTES);
