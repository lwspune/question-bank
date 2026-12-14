import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_PH_EP_POTENTIAL_NOTE } from "./potential";
import { CUET_PH_EP_CAPACITORS_NOTE } from "./capacitors";

export { CUET_PH_EP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-physics/electrostatic-potential-and-capacitance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetp-ep-` here and `cuetpep-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/physics/electrostatic-potential-and-capacitance.ts). Order matches `subtopicOrder`.
 */
export const CUET_PH_EP_NOTES: Record<string, SubtopicNote> = {
  "cuetp-ep-potential": CUET_PH_EP_POTENTIAL_NOTE,
  "cuetp-ep-capacitors": CUET_PH_EP_CAPACITORS_NOTE,
};

export const CUET_PH_EP_SLUGS = Object.keys(CUET_PH_EP_NOTES);
