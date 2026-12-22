import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_BA_AGRICULTURE_NOTE } from "./agriculture";
import { BH_BI_BA_MEDICINE_NOTE } from "./medicine";
import { BH_BI_BA_TRANSGENIC_NOTE } from "./transgenic";
import { BH_BI_BA_ETHICAL_NOTE } from "./ethical";

export { BH_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/biotechnology-and-its-applications/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-ba-` here and `bhbba-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "bhb-ba-agriculture": BH_BI_BA_AGRICULTURE_NOTE,
  "bhb-ba-medicine": BH_BI_BA_MEDICINE_NOTE,
  "bhb-ba-transgenic": BH_BI_BA_TRANSGENIC_NOTE,
  "bhb-ba-ethical": BH_BI_BA_ETHICAL_NOTE,
};

export const BH_BI_BA_SLUGS = Object.keys(BH_BI_BA_NOTES);
