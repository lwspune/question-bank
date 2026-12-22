import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_TA_CONCEPT_NOTE } from "./concept";
import { UGN_TA_LEARNERS_NOTE } from "./learners";
import { UGN_TA_FACTORS_NOTE } from "./factors";
import { UGN_TA_METHODS_NOTE } from "./methods";
import { UGN_TA_SUPPORT_NOTE } from "./support";
import { UGN_TA_EVALUATION_NOTE } from "./evaluation";

export { UGN_TA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/teaching-aptitude/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-ta-` here and `ugnta-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_TA_NOTES: Record<string, SubtopicNote> = {
  "ugn-ta-concept": UGN_TA_CONCEPT_NOTE,
  "ugn-ta-learners": UGN_TA_LEARNERS_NOTE,
  "ugn-ta-factors": UGN_TA_FACTORS_NOTE,
  "ugn-ta-methods": UGN_TA_METHODS_NOTE,
  "ugn-ta-support": UGN_TA_SUPPORT_NOTE,
  "ugn-ta-evaluation": UGN_TA_EVALUATION_NOTE,
};

export const UGN_TA_SLUGS = Object.keys(UGN_TA_NOTES);
