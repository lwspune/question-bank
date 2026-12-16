import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_EX_LAWS_NOTE } from "./laws";
import { AIS9_EX_EQUATIONS_NOTE } from "./equations";

export { AIS9_MBEXPONENTS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-maths/exponents-and-powers/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-ex-` here and `ais9ex-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/exponents-and-powers.ts). Order matches `subtopicOrder`.
 */
export const AIS9_MBEXPONENTS_NOTES: Record<string, SubtopicNote> = {
  "ais9-ex-laws": AIS9_EX_LAWS_NOTE,
  "ais9-ex-equations": AIS9_EX_EQUATIONS_NOTE,
};

export const AIS9_MBEXPONENTS_SLUGS = Object.keys(AIS9_MBEXPONENTS_NOTES);
