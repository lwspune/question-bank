import type { SubtopicNote } from "@/app/notes/_types";
import { CHSL_TG_RATIOS_NOTE } from "./ratios";
import { CHSL_TG_IDENTITIES_NOTE } from "./identities";
import { CHSL_TG_ANGLES_NOTE } from "./angles";

export { CHSL_TRIGONOMETRY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ssc-chsl-maths/trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `chsl-tg-` here and `chsltg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/ssc-cgl/reshape-chsl/trigonometry.ts). Order matches `subtopicOrder`.
 */
export const CHSL_TRIGONOMETRY_NOTES: Record<string, SubtopicNote> = {
  "chsl-tg-ratios": CHSL_TG_RATIOS_NOTE,
  "chsl-tg-identities": CHSL_TG_IDENTITIES_NOTE,
  "chsl-tg-angles": CHSL_TG_ANGLES_NOTE,
};

export const CHSL_TRIGONOMETRY_SLUGS = Object.keys(CHSL_TRIGONOMETRY_NOTES);
