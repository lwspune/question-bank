import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_BT_PRINCIPLES_NOTE } from "./principles";
import { HSC_BI_BT_METHODOLOGY_NOTE } from "./methodology";
import { HSC_BI_BT_APPLICATIONS_NOTE } from "./applications";
import { HSC_BI_BT_BIOPATENT_NOTE } from "./biopatent";

export { HSC_BI_BT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/biotechnology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-bt-` here and `hscbbt-` on concept slugs.
 *
 * 4 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_BT_NOTES: Record<string, SubtopicNote> = {
  "hscb-bt-principles": HSC_BI_BT_PRINCIPLES_NOTE,
  "hscb-bt-methodology": HSC_BI_BT_METHODOLOGY_NOTE,
  "hscb-bt-applications": HSC_BI_BT_APPLICATIONS_NOTE,
  "hscb-bt-biopatent": HSC_BI_BT_BIOPATENT_NOTE,
};

export const HSC_BI_BT_SLUGS = Object.keys(HSC_BI_BT_NOTES);
