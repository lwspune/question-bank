import type { SubtopicNote } from "@/app/notes/_types";
import { KT_MA_TR_FIGURES_NOTE } from "./figures";
import { KT_MA_TR_BPT_NOTE } from "./bpt";
import { KT_MA_TR_CRITERIA_NOTE } from "./criteria";
import { KT_MA_TR_AREAS_NOTE } from "./areas";
import { KT_MA_TR_PYTHAGORAS_NOTE } from "./pythagoras";

export { KT_MA_TR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktm-tr-` here and `ktmtr-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_MA_TR_NOTES: Record<string, SubtopicNote> = {
  "ktm-tr-figures": KT_MA_TR_FIGURES_NOTE,
  "ktm-tr-bpt": KT_MA_TR_BPT_NOTE,
  "ktm-tr-criteria": KT_MA_TR_CRITERIA_NOTE,
  "ktm-tr-areas": KT_MA_TR_AREAS_NOTE,
  "ktm-tr-pythagoras": KT_MA_TR_PYTHAGORAS_NOTE,
};

export const KT_MA_TR_SLUGS = Object.keys(KT_MA_TR_NOTES);
