import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_AK_CARBONYL_NOTE } from "./carbonyl";
import { BH_CH_AK_PREPARATION_NOTE } from "./preparation";
import { BH_CH_AK_PHYSICAL_NOTE } from "./physical";
import { BH_CH_AK_REACTIONS_NOTE } from "./reactions";
import { BH_CH_AK_USES_NOTE } from "./uses";
import { BH_CH_AK_CARBOXYL_NOTE } from "./carboxyl";
import { BH_CH_AK_ACIDREACTIONS_NOTE } from "./acidreactions";
import { BH_CH_AK_ACIDUSES_NOTE } from "./aciduses";

export { BH_CH_AK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/aldehydes-ketones-and-carboxylic-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-ak-` here and `bhcak-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_AK_NOTES: Record<string, SubtopicNote> = {
  "bhc-ak-carbonyl": BH_CH_AK_CARBONYL_NOTE,
  "bhc-ak-preparation": BH_CH_AK_PREPARATION_NOTE,
  "bhc-ak-physical": BH_CH_AK_PHYSICAL_NOTE,
  "bhc-ak-reactions": BH_CH_AK_REACTIONS_NOTE,
  "bhc-ak-uses": BH_CH_AK_USES_NOTE,
  "bhc-ak-carboxyl": BH_CH_AK_CARBOXYL_NOTE,
  "bhc-ak-acidreactions": BH_CH_AK_ACIDREACTIONS_NOTE,
  "bhc-ak-aciduses": BH_CH_AK_ACIDUSES_NOTE,
};

export const BH_CH_AK_SLUGS = Object.keys(BH_CH_AK_NOTES);
