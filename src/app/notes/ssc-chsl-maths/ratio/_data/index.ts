import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_RA_BASICS_NOTE } from "./basics";
import { CHSL_RA_CHANGING_NOTE } from "./changing";
import { CHSL_RA_PARTNERSHIP_NOTE } from "./partnership";
import { CHSL_RA_MIXTURES_NOTE } from "./mixtures";
import { CHSL_RA_ALLIGATION_NOTE } from "./alligation";

export { CHSL_RATIO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/ratio/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-ra-` here and `chslra-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/ratio.ts). Order matches `subtopicOrder`.
 */
export const CHSL_RATIO_NOTES: Record<string, SubtopicNote> = {
  "chsl-ra-basics": CHSL_RA_BASICS_NOTE,
  "chsl-ra-changing": CHSL_RA_CHANGING_NOTE,
  "chsl-ra-partnership": CHSL_RA_PARTNERSHIP_NOTE,
  "chsl-ra-mixtures": CHSL_RA_MIXTURES_NOTE,
  "chsl-ra-alligation": CHSL_RA_ALLIGATION_NOTE,
};

export const CHSL_RATIO_SLUGS = Object.keys(CHSL_RATIO_NOTES);
