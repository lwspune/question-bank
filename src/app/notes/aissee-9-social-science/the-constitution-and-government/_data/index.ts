import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CG_CONSTITUTION_NOTE } from "./constitution";
import { AIS9_CG_PARLIAMENT_NOTE } from "./parliament";
import { AIS9_CG_COURTS_NOTE } from "./courts";
import { AIS9_CG_LOCAL_NOTE } from "./local";

export { AIS9_SSCONSTITUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/the-constitution-and-government/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-cg-` here and `ais9cg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/the-constitution-and-government.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSCONSTITUTION_NOTES: Record<string, SubtopicNote> = {
  "ais9-cg-constitution": AIS9_CG_CONSTITUTION_NOTE,
  "ais9-cg-parliament": AIS9_CG_PARLIAMENT_NOTE,
  "ais9-cg-courts": AIS9_CG_COURTS_NOTE,
  "ais9-cg-local": AIS9_CG_LOCAL_NOTE,
};

export const AIS9_SSCONSTITUTION_SLUGS = Object.keys(AIS9_SSCONSTITUTION_NOTES);
