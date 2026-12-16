import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_NM_REFORM_NOTE } from "./reform";
import { AIS9_NM_FREEDOM_NOTE } from "./freedom";

export { AIS9_SSREFORM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/social-reform-and-the-national-movement/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-nm-` here and `ais9nm-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/social-reform-and-the-national-movement.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSREFORM_NOTES: Record<string, SubtopicNote> = {
  "ais9-nm-reform": AIS9_NM_REFORM_NOTE,
  "ais9-nm-freedom": AIS9_NM_FREEDOM_NOTE,
};

export const AIS9_SSREFORM_SLUGS = Object.keys(AIS9_SSREFORM_NOTES);
