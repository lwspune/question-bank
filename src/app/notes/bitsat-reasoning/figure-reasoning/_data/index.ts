import type { SubtopicNote } from "@/app/notes/_types";
import { BITR_FI_COUNTING_NOTE } from "./counting";
import { BITR_FI_DICE_NOTE } from "./dice";
import { BITR_FI_EMBEDDED_NOTE } from "./embedded";
import { BITR_FI_ANALOGY_NOTE } from "./analogy";
import { BITR_FI_SERIES_NOTE } from "./series";
import { BITR_FI_MIRROR_NOTE } from "./mirror";

export { BITR_FI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-reasoning/figure-reasoning/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitr-fi-` here, `bitrfi-` on concepts.
 */
export const BITR_FI_NOTES: Record<string, SubtopicNote> = {
  "bitr-fi-counting": BITR_FI_COUNTING_NOTE,
  "bitr-fi-dice": BITR_FI_DICE_NOTE,
  "bitr-fi-embedded": BITR_FI_EMBEDDED_NOTE,
  "bitr-fi-analogy": BITR_FI_ANALOGY_NOTE,
  "bitr-fi-series": BITR_FI_SERIES_NOTE,
  "bitr-fi-mirror": BITR_FI_MIRROR_NOTE,
};

export const BITR_FI_SLUGS = Object.keys(BITR_FI_NOTES);
