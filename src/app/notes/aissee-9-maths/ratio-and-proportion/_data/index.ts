import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_RP_RATIO_NOTE } from "./ratio";

export { AIS9_MCRATIO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/ratio-and-proportion/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-rp-` here and `ais9rp-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/ratio-and-proportion.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCRATIO_NOTES: Record<string, SubtopicNote> = {
  "ais9-rp-ratio": AIS9_RP_RATIO_NOTE,
};

export const AIS9_MCRATIO_SLUGS = Object.keys(AIS9_MCRATIO_NOTES);
