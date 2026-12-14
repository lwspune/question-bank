import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_OE_CHEMICAL_NOTE } from "./chemical";
import { HSC_BI_OE_ORGANIC_NOTE } from "./organic";
import { HSC_BI_OE_DARWINISM_NOTE } from "./darwinism";
import { HSC_BI_OE_MUTATION_NOTE } from "./mutation";
import { HSC_BI_OE_MODERN_NOTE } from "./modern";
import { HSC_BI_OE_MECHANISM_NOTE } from "./mechanism";
import { HSC_BI_OE_HARDY_WEINBERG_NOTE } from "./hardy-weinberg";
import { HSC_BI_OE_ADAPTIVE_NOTE } from "./adaptive";
import { HSC_BI_OE_EVIDENCES_NOTE } from "./evidences";
import { HSC_BI_OE_GEOLOGICAL_NOTE } from "./geological";
import { HSC_BI_OE_HUMAN_NOTE } from "./human";

export { HSC_BI_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/origin-and-evolution-of-life/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-oe-` here and `hscboe-` on concept slugs.
 *
 * 11 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_OE_NOTES: Record<string, SubtopicNote> = {
  "hscb-oe-chemical": HSC_BI_OE_CHEMICAL_NOTE,
  "hscb-oe-organic": HSC_BI_OE_ORGANIC_NOTE,
  "hscb-oe-darwinism": HSC_BI_OE_DARWINISM_NOTE,
  "hscb-oe-mutation": HSC_BI_OE_MUTATION_NOTE,
  "hscb-oe-modern": HSC_BI_OE_MODERN_NOTE,
  "hscb-oe-mechanism": HSC_BI_OE_MECHANISM_NOTE,
  "hscb-oe-hardy-weinberg": HSC_BI_OE_HARDY_WEINBERG_NOTE,
  "hscb-oe-adaptive": HSC_BI_OE_ADAPTIVE_NOTE,
  "hscb-oe-evidences": HSC_BI_OE_EVIDENCES_NOTE,
  "hscb-oe-geological": HSC_BI_OE_GEOLOGICAL_NOTE,
  "hscb-oe-human": HSC_BI_OE_HUMAN_NOTE,
};

export const HSC_BI_OE_SLUGS = Object.keys(HSC_BI_OE_NOTES);
