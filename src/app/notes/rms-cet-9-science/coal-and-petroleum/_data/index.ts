import type { SubtopicNote } from "@/app/notes/_types";
import { RMS9_PE_FUELS_NOTE } from "./fuels";

export { RMS9_COAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rms-cet-9-science/coal-and-petroleum/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rms9-pe-` here and `rms9pe-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/rms-cet-9/coal-and-petroleum.ts). Order matches `subtopicOrder`.
 */
export const RMS9_COAL_NOTES: Record<string, SubtopicNote> = {
  "rms9-pe-fuels": RMS9_PE_FUELS_NOTE,
};

export const RMS9_COAL_SLUGS = Object.keys(RMS9_COAL_NOTES);
