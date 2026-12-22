import type { SubtopicNote } from "@/app/notes/_types";
import { KA_CH_AM_STRUCTURE_NOTE } from "./structure";
import { KA_CH_AM_PREPARATION_NOTE } from "./preparation";
import { KA_CH_AM_REACTIONS_NOTE } from "./reactions";
import { KA_CH_AM_DIAZOTISATION_NOTE } from "./diazotisation";
import { KA_CH_AM_DIAZONIUM_NOTE } from "./diazonium";

export { KA_CH_AM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-chemistry/amines/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kac-am-` here and `kacam-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_CH_AM_NOTES: Record<string, SubtopicNote> = {
  "kac-am-structure": KA_CH_AM_STRUCTURE_NOTE,
  "kac-am-preparation": KA_CH_AM_PREPARATION_NOTE,
  "kac-am-reactions": KA_CH_AM_REACTIONS_NOTE,
  "kac-am-diazotisation": KA_CH_AM_DIAZOTISATION_NOTE,
  "kac-am-diazonium": KA_CH_AM_DIAZONIUM_NOTE,
};

export const KA_CH_AM_SLUGS = Object.keys(KA_CH_AM_NOTES);
