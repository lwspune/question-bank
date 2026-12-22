import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_AK_PREPARATION_NOTE } from "./preparation";
import { RJ_CH_AK_REACTIONS_NOTE } from "./reactions";
import { RJ_CH_AK_USES_NOTE } from "./uses";
import { RJ_CH_AK_ACIDNAMES_NOTE } from "./acidnames";
import { RJ_CH_AK_ACIDPREP_NOTE } from "./acidprep";
import { RJ_CH_AK_ACIDREACTIONS_NOTE } from "./acidreactions";

export { RJ_CH_AK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/aldehydes-ketones-and-carboxylic-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-ak-` here and `rjcak-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_AK_NOTES: Record<string, SubtopicNote> = {
  "rjc-ak-preparation": RJ_CH_AK_PREPARATION_NOTE,
  "rjc-ak-reactions": RJ_CH_AK_REACTIONS_NOTE,
  "rjc-ak-uses": RJ_CH_AK_USES_NOTE,
  "rjc-ak-acidnames": RJ_CH_AK_ACIDNAMES_NOTE,
  "rjc-ak-acidprep": RJ_CH_AK_ACIDPREP_NOTE,
  "rjc-ak-acidreactions": RJ_CH_AK_ACIDREACTIONS_NOTE,
};

export const RJ_CH_AK_SLUGS = Object.keys(RJ_CH_AK_NOTES);
