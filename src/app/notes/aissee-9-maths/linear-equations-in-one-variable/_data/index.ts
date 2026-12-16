import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_LE_NUMBERS_NOTE } from "./numbers";
import { AIS9_LE_PARTS_NOTE } from "./parts";
import { AIS9_LE_AGES_NOTE } from "./ages";

export { AIS9_MBLINEAR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/linear-equations-in-one-variable/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-le-` here and `ais9le-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/linear-equations-in-one-variable.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MBLINEAR_NOTES: Record<string, SubtopicNote> = {
  "ais9-le-numbers": AIS9_LE_NUMBERS_NOTE,
  "ais9-le-parts": AIS9_LE_PARTS_NOTE,
  "ais9-le-ages": AIS9_LE_AGES_NOTE,
};

export const AIS9_MBLINEAR_SLUGS = Object.keys(AIS9_MBLINEAR_NOTES);
