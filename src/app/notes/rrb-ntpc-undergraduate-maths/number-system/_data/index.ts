import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_NS_PRIMES_NOTE } from "./primes";
import { RRU_NS_TESTS_NOTE } from "./tests";
import { RRU_NS_DIGITS_NOTE } from "./digits";
import { RRU_NS_DIVISION_NOTE } from "./division";
import { RRU_NS_LAWS_NOTE } from "./laws";
import { RRU_NS_RATIO_NOTE } from "./ratio";
import { RRU_NS_APPLY_NOTE } from "./apply";

export { RRU_NUMBER_SYSTEM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/number-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-ns-` here and `rruns-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/number-system.ts). Order matches `subtopicOrder`.
 */
export const RRU_NUMBER_SYSTEM_NOTES: Record<string, SubtopicNote> = {
  "rru-ns-primes": RRU_NS_PRIMES_NOTE,
  "rru-ns-tests": RRU_NS_TESTS_NOTE,
  "rru-ns-digits": RRU_NS_DIGITS_NOTE,
  "rru-ns-division": RRU_NS_DIVISION_NOTE,
  "rru-ns-laws": RRU_NS_LAWS_NOTE,
  "rru-ns-ratio": RRU_NS_RATIO_NOTE,
  "rru-ns-apply": RRU_NS_APPLY_NOTE,
};

export const RRU_NUMBER_SYSTEM_SLUGS = Object.keys(RRU_NUMBER_SYSTEM_NOTES);
