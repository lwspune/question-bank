import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_LV_LING_NOTE } from "./ling";
import { MPM_LV_VACHAN_NOTE } from "./vachan";
import { MPM_LV_SAMANYARUP_NOTE } from "./samanyarup";
import { MPM_LV_VIBHAKTI_NOTE } from "./vibhakti";

export { MPM_LV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/ling-vachan-vibhakti/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-lv-` here and `mpmlv-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_LV_NOTES: Record<string, SubtopicNote> = {
  "mpm-lv-ling": MPM_LV_LING_NOTE,
  "mpm-lv-vachan": MPM_LV_VACHAN_NOTE,
  "mpm-lv-samanyarup": MPM_LV_SAMANYARUP_NOTE,
  "mpm-lv-vibhakti": MPM_LV_VIBHAKTI_NOTE,
};

export const MPM_LV_SLUGS = Object.keys(MPM_LV_NOTES);
