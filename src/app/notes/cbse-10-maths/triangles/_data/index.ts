import type { SubtopicNote } from "@/app/notes/_types";
import { CT_MA_TR_FIGURES_NOTE } from "./figures";
import { CT_MA_TR_BPT_NOTE } from "./bpt";
import { CT_MA_TR_CRITERIA_NOTE } from "./criteria";
import { CT_MA_TR_APPLICATIONS_NOTE } from "./applications";

export { CT_MA_TR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-maths/triangles/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctm-tr-` here and `ctmtr-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_MA_TR_NOTES: Record<string, SubtopicNote> = {
  "ctm-tr-figures": CT_MA_TR_FIGURES_NOTE,
  "ctm-tr-bpt": CT_MA_TR_BPT_NOTE,
  "ctm-tr-criteria": CT_MA_TR_CRITERIA_NOTE,
  "ctm-tr-applications": CT_MA_TR_APPLICATIONS_NOTE,
};

export const CT_MA_TR_SLUGS = Object.keys(CT_MA_TR_NOTES);
