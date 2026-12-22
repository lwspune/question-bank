import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_BA_AGRICULTURE_NOTE } from "./agriculture";
import { RJ_BI_BA_MEDICINE_NOTE } from "./medicine";
import { RJ_BI_BA_TRANSGENIC_NOTE } from "./transgenic";

export { RJ_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/biotechnology-and-its-applications/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-ba-` here and `rjbba-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "rjb-ba-agriculture": RJ_BI_BA_AGRICULTURE_NOTE,
  "rjb-ba-medicine": RJ_BI_BA_MEDICINE_NOTE,
  "rjb-ba-transgenic": RJ_BI_BA_TRANSGENIC_NOTE,
};

export const RJ_BI_BA_SLUGS = Object.keys(RJ_BI_BA_NOTES);
