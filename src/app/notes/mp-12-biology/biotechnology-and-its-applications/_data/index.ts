import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_BA_AGRICULTURE_NOTE } from "./agriculture";
import { MP_BI_BA_MEDICINE_NOTE } from "./medicine";
import { MP_BI_BA_TRANSGENIC_NOTE } from "./transgenic";
import { MP_BI_BA_ETHICS_NOTE } from "./ethics";

export { MP_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/biotechnology-and-its-applications/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-ba-` here and `mpbba-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "mpb-ba-agriculture": MP_BI_BA_AGRICULTURE_NOTE,
  "mpb-ba-medicine": MP_BI_BA_MEDICINE_NOTE,
  "mpb-ba-transgenic": MP_BI_BA_TRANSGENIC_NOTE,
  "mpb-ba-ethics": MP_BI_BA_ETHICS_NOTE,
};

export const MP_BI_BA_SLUGS = Object.keys(MP_BI_BA_NOTES);
