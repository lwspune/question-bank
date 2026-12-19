import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_P1_DENSITY_NOTE } from "./density";
import { HSC_GE_P1_PATTERNS_NOTE } from "./patterns";
import { HSC_GE_P1_PHYSICAL_NOTE } from "./physical";
import { HSC_GE_P1_HUMAN_NOTE } from "./human";
import { HSC_GE_P1_COMPONENTS_NOTE } from "./components";
import { HSC_GE_P1_RATES_NOTE } from "./rates";
import { HSC_GE_P1_DTT_NOTE } from "./dtt";

export { HSC_GE_P1_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/population-part-1/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-p1-` here and `hscgp1-` on concept slugs.
 *
 * 7 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_P1_NOTES: Record<string, SubtopicNote> = {
  "hscg-p1-density": HSC_GE_P1_DENSITY_NOTE,
  "hscg-p1-patterns": HSC_GE_P1_PATTERNS_NOTE,
  "hscg-p1-physical": HSC_GE_P1_PHYSICAL_NOTE,
  "hscg-p1-human": HSC_GE_P1_HUMAN_NOTE,
  "hscg-p1-components": HSC_GE_P1_COMPONENTS_NOTE,
  "hscg-p1-rates": HSC_GE_P1_RATES_NOTE,
  "hscg-p1-dtt": HSC_GE_P1_DTT_NOTE,
};

export const HSC_GE_P1_SLUGS = Object.keys(HSC_GE_P1_NOTES);
