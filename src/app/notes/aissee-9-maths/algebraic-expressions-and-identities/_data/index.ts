import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_AE_OPERATIONS_NOTE } from "./operations";
import { AIS9_AE_IDENTITIES_NOTE } from "./identities";

export { AIS9_MAALGEBRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/algebraic-expressions-and-identities/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ae-` here and `ais9ae-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/algebraic-expressions-and-identities.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MAALGEBRA_NOTES: Record<string, SubtopicNote> = {
  "ais9-ae-operations": AIS9_AE_OPERATIONS_NOTE,
  "ais9-ae-identities": AIS9_AE_IDENTITIES_NOTE,
};

export const AIS9_MAALGEBRA_SLUGS = Object.keys(AIS9_MAALGEBRA_NOTES);
