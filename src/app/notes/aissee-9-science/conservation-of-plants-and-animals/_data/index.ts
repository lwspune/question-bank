import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_CO_BIODIVERSITY_NOTE } from "./biodiversity";

export { AIS9_SCCONSERVATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-science/conservation-of-plants-and-animals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-co-` here and `ais9co-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/conservation-of-plants-and-animals.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SCCONSERVATION_NOTES: Record<string, SubtopicNote> = {
  "ais9-co-biodiversity": AIS9_CO_BIODIVERSITY_NOTE,
};

export const AIS9_SCCONSERVATION_SLUGS = Object.keys(AIS9_SCCONSERVATION_NOTES);
