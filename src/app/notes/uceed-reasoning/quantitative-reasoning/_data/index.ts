import type { SubtopicNote } from "@/app/notes/_types";
import { UCEED_AL_QR_POLYGONS_NOTE } from "./polygons";
import { UCEED_AL_QR_CIRCLES_NOTE } from "./circles";
import { UCEED_AL_QR_VOLUME_NOTE } from "./volume";
import { UCEED_AL_QR_RATIO_NOTE } from "./ratio";
import { UCEED_AL_QR_NUMBERS_NOTE } from "./numbers";

export { UCEED_AL_QR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/uceed-reasoning/quantitative-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uca-qr-` here and `ucaqr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/uceed/notes/plans/analytical-and-logical-reasoning/quantitative-reasoning.ts). Order matches `subtopicOrder`.
 */
export const UCEED_AL_QR_NOTES: Record<string, SubtopicNote> = {
  "uca-qr-polygons": UCEED_AL_QR_POLYGONS_NOTE,
  "uca-qr-circles": UCEED_AL_QR_CIRCLES_NOTE,
  "uca-qr-volume": UCEED_AL_QR_VOLUME_NOTE,
  "uca-qr-ratio": UCEED_AL_QR_RATIO_NOTE,
  "uca-qr-numbers": UCEED_AL_QR_NUMBERS_NOTE,
};

export const UCEED_AL_QR_SLUGS = Object.keys(UCEED_AL_QR_NOTES);
