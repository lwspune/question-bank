import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_BA_CROPS_NOTE } from "./crops";
import { CUET_BI_BA_MEDICINE_NOTE } from "./medicine";

export { CUET_BI_BA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/biotechnology-and-its-applications/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-ba-` here and `cuetbba-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/biotechnology-and-its-applications.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_BA_NOTES: Record<string, SubtopicNote> = {
  "cuetb-ba-crops": CUET_BI_BA_CROPS_NOTE,
  "cuetb-ba-medicine": CUET_BI_BA_MEDICINE_NOTE,
};

export const CUET_BI_BA_SLUGS = Object.keys(CUET_BI_BA_NOTES);
