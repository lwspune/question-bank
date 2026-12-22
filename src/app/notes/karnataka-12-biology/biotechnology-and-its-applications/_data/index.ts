import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_BA_AGRICULTURE_NOTE } from "./agriculture";
import { KA_BI_BA_MEDICINE_NOTE } from "./medicine";
import { KA_BI_BA_TRANSGENIC_NOTE } from "./transgenic";
import { KA_BI_BA_ETHICAL_NOTE } from "./ethical";

export { KA_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/biotechnology-and-its-applications/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-ba-` here and `kabba-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "kab-ba-agriculture": KA_BI_BA_AGRICULTURE_NOTE,
  "kab-ba-medicine": KA_BI_BA_MEDICINE_NOTE,
  "kab-ba-transgenic": KA_BI_BA_TRANSGENIC_NOTE,
  "kab-ba-ethical": KA_BI_BA_ETHICAL_NOTE,
};

export const KA_BI_BA_SLUGS = Object.keys(KA_BI_BA_NOTES);
