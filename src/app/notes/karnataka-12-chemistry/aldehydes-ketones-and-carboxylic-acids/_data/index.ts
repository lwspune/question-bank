import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_AK_CARBONYL_NOTE } from "./carbonyl";
import { KA_CH_AK_PREPARATION_NOTE } from "./preparation";
import { KA_CH_AK_PHYSICAL_NOTE } from "./physical";
import { KA_CH_AK_REACTIONS_NOTE } from "./reactions";
import { KA_CH_AK_CARBOXYL_NOTE } from "./carboxyl";
import { KA_CH_AK_ACIDPREP_NOTE } from "./acidprep";
import { KA_CH_AK_ACIDREACTIONS_NOTE } from "./acidreactions";

export { KA_CH_AK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/aldehydes-ketones-and-carboxylic-acids/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-ak-` here and `kacak-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_AK_NOTES: Record<string, SubtopicNote> = {
  "kac-ak-carbonyl": KA_CH_AK_CARBONYL_NOTE,
  "kac-ak-preparation": KA_CH_AK_PREPARATION_NOTE,
  "kac-ak-physical": KA_CH_AK_PHYSICAL_NOTE,
  "kac-ak-reactions": KA_CH_AK_REACTIONS_NOTE,
  "kac-ak-carboxyl": KA_CH_AK_CARBOXYL_NOTE,
  "kac-ak-acidprep": KA_CH_AK_ACIDPREP_NOTE,
  "kac-ak-acidreactions": KA_CH_AK_ACIDREACTIONS_NOTE,
};

export const KA_CH_AK_SLUGS = Object.keys(KA_CH_AK_NOTES);
