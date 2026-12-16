import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_MI_MICROBES_NOTE } from "./microbes";

export { AIS9_SCMICROORGANISMS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/microorganisms/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-mi-` here and `ais9mi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/microorganisms.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCMICROORGANISMS_NOTES: Record<string, SubtopicNote> = {
  "ais9-mi-microbes": AIS9_MI_MICROBES_NOTE,
};

export const AIS9_SCMICROORGANISMS_SLUGS = Object.keys(AIS9_SCMICROORGANISMS_NOTES);
