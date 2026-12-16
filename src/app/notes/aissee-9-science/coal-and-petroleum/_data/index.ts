import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_PE_FUELS_NOTE } from "./fuels";

export { AIS9_SCCOAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/coal-and-petroleum/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-pe-` here and `ais9pe-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/coal-and-petroleum.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCCOAL_NOTES: Record<string, SubtopicNote> = {
  "ais9-pe-fuels": AIS9_PE_FUELS_NOTE,
};

export const AIS9_SCCOAL_SLUGS = Object.keys(AIS9_SCCOAL_NOTES);
