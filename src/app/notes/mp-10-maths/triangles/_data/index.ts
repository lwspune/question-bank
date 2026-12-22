import type { SubtopicNote } from "@/app/notes/_types";
import { MT_MA_TR_FIGURES_NOTE } from "./figures";
import { MT_MA_TR_BPT_NOTE } from "./bpt";
import { MT_MA_TR_CRITERIA_NOTE } from "./criteria";
import { MT_MA_TR_APPLICATIONS_NOTE } from "./applications";
import { MT_MA_TR_AREAS_NOTE } from "./areas";

export { MT_MA_TR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mtm-tr-` here and `mtmtr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_MA_TR_NOTES: Record<string, SubtopicNote> = {
  "mtm-tr-figures": MT_MA_TR_FIGURES_NOTE,
  "mtm-tr-bpt": MT_MA_TR_BPT_NOTE,
  "mtm-tr-criteria": MT_MA_TR_CRITERIA_NOTE,
  "mtm-tr-applications": MT_MA_TR_APPLICATIONS_NOTE,
  "mtm-tr-areas": MT_MA_TR_AREAS_NOTE,
};

export const MT_MA_TR_SLUGS = Object.keys(MT_MA_TR_NOTES);
