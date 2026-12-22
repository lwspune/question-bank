import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_MR_FRACTIONS_NOTE } from "./fractions";
import { UGN_MR_PERCENTAGE_NOTE } from "./percentage";
import { UGN_MR_INTEREST_NOTE } from "./interest";
import { UGN_MR_AVERAGES_NOTE } from "./averages";
import { UGN_MR_TIME_NOTE } from "./time";
import { UGN_MR_SERIES_NOTE } from "./series";

export { UGN_MR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/mathematical-reasoning-and-aptitude/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-mr-` here and `ugnmr-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_MR_NOTES: Record<string, SubtopicNote> = {
  "ugn-mr-fractions": UGN_MR_FRACTIONS_NOTE,
  "ugn-mr-percentage": UGN_MR_PERCENTAGE_NOTE,
  "ugn-mr-interest": UGN_MR_INTEREST_NOTE,
  "ugn-mr-averages": UGN_MR_AVERAGES_NOTE,
  "ugn-mr-time": UGN_MR_TIME_NOTE,
  "ugn-mr-series": UGN_MR_SERIES_NOTE,
};

export const UGN_MR_SLUGS = Object.keys(UGN_MR_NOTES);
