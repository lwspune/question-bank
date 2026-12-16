import type { SubtopicNote } from "@/app/notes/_types";
import { AIS6_RP_RATIO_NOTE } from "./ratio";
import { AIS6_RP_UNITARY_NOTE } from "./unitary";

export { AIS6_RATIO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-6-maths/ratio-proportion-and-unitary-method/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais6-rp-` here and `ais6rp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-6/ratio-proportion-and-unitary-method.ts). Order matches `subtopicOrder`.
 */
export const AIS6_RATIO_NOTES: Record<string, SubtopicNote> = {
  "ais6-rp-ratio": AIS6_RP_RATIO_NOTE,
  "ais6-rp-unitary": AIS6_RP_UNITARY_NOTE,
};

export const AIS6_RATIO_SLUGS = Object.keys(AIS6_RATIO_NOTES);
