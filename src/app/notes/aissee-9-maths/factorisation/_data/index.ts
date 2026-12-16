import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_FA_FACTORS_NOTE } from "./factors";

export { AIS9_MCFACTORISATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/factorisation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-fa-` here and `ais9fa-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/factorisation.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MCFACTORISATION_NOTES: Record<string, SubtopicNote> = {
  "ais9-fa-factors": AIS9_FA_FACTORS_NOTE,
};

export const AIS9_MCFACTORISATION_SLUGS = Object.keys(AIS9_MCFACTORISATION_NOTES);
