import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_BA_AGRICULTURE_NOTE } from "./agriculture";
import { CB_BI_BA_MEDICINE_NOTE } from "./medicine";
import { CB_BI_BA_TRANSGENIC_NOTE } from "./transgenic";
import { CB_BI_BA_ETHICAL_NOTE } from "./ethical";

export { CB_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/biotechnology-and-its-applications/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-ba-` here and `cbbba-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "cbb-ba-agriculture": CB_BI_BA_AGRICULTURE_NOTE,
  "cbb-ba-medicine": CB_BI_BA_MEDICINE_NOTE,
  "cbb-ba-transgenic": CB_BI_BA_TRANSGENIC_NOTE,
  "cbb-ba-ethical": CB_BI_BA_ETHICAL_NOTE,
};

export const CB_BI_BA_SLUGS = Object.keys(CB_BI_BA_NOTES);
