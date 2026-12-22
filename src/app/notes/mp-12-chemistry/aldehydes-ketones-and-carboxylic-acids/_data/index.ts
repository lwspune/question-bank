import type { SubtopicNote } from "@/app/notes/_types";
import { MP_CH_AK_CARBONYL_NOTE } from "./carbonyl";
import { MP_CH_AK_PREPARATION_NOTE } from "./preparation";
import { MP_CH_AK_PHYSICAL_NOTE } from "./physical";
import { MP_CH_AK_REACTIONS_NOTE } from "./reactions";
import { MP_CH_AK_USES_NOTE } from "./uses";
import { MP_CH_AK_ACIDPREP_NOTE } from "./acidprep";
import { MP_CH_AK_ACIDREACTIONS_NOTE } from "./acidreactions";
import { MP_CH_AK_ACIDUSES_NOTE } from "./aciduses";

export { MP_CH_AK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-chemistry/aldehydes-ketones-and-carboxylic-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpc-ak-` here and `mpcak-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_CH_AK_NOTES: Record<string, SubtopicNote> = {
  "mpc-ak-carbonyl": MP_CH_AK_CARBONYL_NOTE,
  "mpc-ak-preparation": MP_CH_AK_PREPARATION_NOTE,
  "mpc-ak-physical": MP_CH_AK_PHYSICAL_NOTE,
  "mpc-ak-reactions": MP_CH_AK_REACTIONS_NOTE,
  "mpc-ak-uses": MP_CH_AK_USES_NOTE,
  "mpc-ak-acidprep": MP_CH_AK_ACIDPREP_NOTE,
  "mpc-ak-acidreactions": MP_CH_AK_ACIDREACTIONS_NOTE,
  "mpc-ak-aciduses": MP_CH_AK_ACIDUSES_NOTE,
};

export const MP_CH_AK_SLUGS = Object.keys(MP_CH_AK_NOTES);
