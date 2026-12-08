import type { SubtopicNote } from "@/app/notes/_types";
import { RMS6_RP_RATIO_NOTE } from "./ratio";
import { RMS6_RP_UNITARY_NOTE } from "./unitary";

export { RMS6_RATIO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-6-maths/ratio-proportion-and-unitary-method/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms6-rp-` here and `rms6rp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-6/ratio-proportion-and-unitary-method.ts). Order matches `subtopicOrder`.
 */
export const RMS6_RATIO_NOTES: Record<string, SubtopicNote> = {
  "rms6-rp-ratio": RMS6_RP_RATIO_NOTE,
  "rms6-rp-unitary": RMS6_RP_UNITARY_NOTE,
};

export const RMS6_RATIO_SLUGS = Object.keys(RMS6_RATIO_NOTES);
