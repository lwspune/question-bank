import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_CK_RATE_NOTE } from "./rate";
import { UP_CH_CK_FACTORS_NOTE } from "./factors";
import { UP_CH_CK_INTEGRATED_NOTE } from "./integrated";
import { UP_CH_CK_TEMPERATURE_NOTE } from "./temperature";

export { UP_CH_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/chemical-kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-ck-` here and `upcck-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_CK_NOTES: Record<string, SubtopicNote> = {
  "upc-ck-rate": UP_CH_CK_RATE_NOTE,
  "upc-ck-factors": UP_CH_CK_FACTORS_NOTE,
  "upc-ck-integrated": UP_CH_CK_INTEGRATED_NOTE,
  "upc-ck-temperature": UP_CH_CK_TEMPERATURE_NOTE,
};

export const UP_CH_CK_SLUGS = Object.keys(UP_CH_CK_NOTES);
