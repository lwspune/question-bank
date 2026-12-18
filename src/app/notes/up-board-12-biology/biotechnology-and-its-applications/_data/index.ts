import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_BA_AGRICULTURE_NOTE } from "./agriculture";
import { UP_BI_BA_MEDICINE_NOTE } from "./medicine";
import { UP_BI_BA_TRANSGENIC_NOTE } from "./transgenic";
import { UP_BI_BA_ETHICAL_NOTE } from "./ethical";

export { UP_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/biotechnology-and-its-applications/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-ba-` here and `upbba-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "upb-ba-agriculture": UP_BI_BA_AGRICULTURE_NOTE,
  "upb-ba-medicine": UP_BI_BA_MEDICINE_NOTE,
  "upb-ba-transgenic": UP_BI_BA_TRANSGENIC_NOTE,
  "upb-ba-ethical": UP_BI_BA_ETHICAL_NOTE,
};

export const UP_BI_BA_SLUGS = Object.keys(UP_BI_BA_NOTES);
