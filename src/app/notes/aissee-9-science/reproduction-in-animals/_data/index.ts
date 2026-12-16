import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_RA_MODES_NOTE } from "./modes";

export { AIS9_SCREPRODUCTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/reproduction-in-animals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ra-` here and `ais9ra-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/reproduction-in-animals.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCREPRODUCTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-ra-modes": AIS9_RA_MODES_NOTE,
};

export const AIS9_SCREPRODUCTION_SLUGS = Object.keys(AIS9_SCREPRODUCTION_NOTES);
