import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_AK_NOMENCLATURE_NOTE } from "./nomenclature";
import { UP_CH_AK_PREPARATION_NOTE } from "./preparation";
import { UP_CH_AK_REACTIONS_NOTE } from "./reactions";
import { UP_CH_AK_USES_NOTE } from "./uses";
import { UP_CH_AK_CARBOXYL_NOTE } from "./carboxyl";
import { UP_CH_AK_ACIDPREP_NOTE } from "./acidprep";
import { UP_CH_AK_ACIDREACTIONS_NOTE } from "./acidreactions";

export { UP_CH_AK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/aldehydes-ketones-and-carboxylic-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-ak-` here and `upcak-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_AK_NOTES: Record<string, SubtopicNote> = {
  "upc-ak-nomenclature": UP_CH_AK_NOMENCLATURE_NOTE,
  "upc-ak-preparation": UP_CH_AK_PREPARATION_NOTE,
  "upc-ak-reactions": UP_CH_AK_REACTIONS_NOTE,
  "upc-ak-uses": UP_CH_AK_USES_NOTE,
  "upc-ak-carboxyl": UP_CH_AK_CARBOXYL_NOTE,
  "upc-ak-acidprep": UP_CH_AK_ACIDPREP_NOTE,
  "upc-ak-acidreactions": UP_CH_AK_ACIDREACTIONS_NOTE,
};

export const UP_CH_AK_SLUGS = Object.keys(UP_CH_AK_NOTES);
