import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_CO_WILDLIFE_NOTE } from "./wildlife";

export { RMS9_CONSERVATION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/conservation-of-plants-and-animals/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-co-` here and `rms9co-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/conservation-of-plants-and-animals.ts). Order matches `subtopicOrder`.
 */
export const RMS9_CONSERVATION_NOTES: Record<string, SubtopicNote> = {
  "rms9-co-wildlife": RMS9_CO_WILDLIFE_NOTE,
};

export const RMS9_CONSERVATION_SLUGS = Object.keys(RMS9_CONSERVATION_NOTES);
