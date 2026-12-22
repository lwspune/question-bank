import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_CH_CK_RATE_NOTE } from "./rate";
import { RJ_CH_CK_INTEGRATED_NOTE } from "./integrated";

export { RJ_CH_CK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-chemistry/chemical-kinetics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjc-ck-` here and `rjcck-` on concept slugs.
 *
 * 2 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_CH_CK_NOTES: Record<string, SubtopicNote> = {
  "rjc-ck-rate": RJ_CH_CK_RATE_NOTE,
  "rjc-ck-integrated": RJ_CH_CK_INTEGRATED_NOTE,
};

export const RJ_CH_CK_SLUGS = Object.keys(RJ_CH_CK_NOTES);
