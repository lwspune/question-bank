import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_OE_ORIGIN_NOTE } from "./origin";
import { CET_BI_OE_CHEMICAL_NOTE } from "./chemical";
import { CET_BI_OE_ORGANIC_NOTE } from "./organic";
import { CET_BI_OE_DARWINISM_NOTE } from "./darwinism";
import { CET_BI_OE_MUTATION_NOTE } from "./mutation";
import { CET_BI_OE_MECHANISM_NOTE } from "./mechanism";
import { CET_BI_OE_HARDY_WEINBERG_NOTE } from "./hardy-weinberg";
import { CET_BI_OE_ADAPTIVE_NOTE } from "./adaptive";
import { CET_BI_OE_EVIDENCES_NOTE } from "./evidences";
import { CET_BI_OE_SPECIATION_NOTE } from "./speciation";
import { CET_BI_OE_GEOLOGICAL_NOTE } from "./geological";
import { CET_BI_OE_HUMAN_NOTE } from "./human";

export { CET_BI_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/origin-and-evolution-of-life/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-oe-` here and `cetboe-` on concept slugs.
 *
 * 12 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_OE_NOTES: Record<string, SubtopicNote> = {
  "cetb-oe-origin": CET_BI_OE_ORIGIN_NOTE,
  "cetb-oe-chemical": CET_BI_OE_CHEMICAL_NOTE,
  "cetb-oe-organic": CET_BI_OE_ORGANIC_NOTE,
  "cetb-oe-darwinism": CET_BI_OE_DARWINISM_NOTE,
  "cetb-oe-mutation": CET_BI_OE_MUTATION_NOTE,
  "cetb-oe-mechanism": CET_BI_OE_MECHANISM_NOTE,
  "cetb-oe-hardy-weinberg": CET_BI_OE_HARDY_WEINBERG_NOTE,
  "cetb-oe-adaptive": CET_BI_OE_ADAPTIVE_NOTE,
  "cetb-oe-evidences": CET_BI_OE_EVIDENCES_NOTE,
  "cetb-oe-speciation": CET_BI_OE_SPECIATION_NOTE,
  "cetb-oe-geological": CET_BI_OE_GEOLOGICAL_NOTE,
  "cetb-oe-human": CET_BI_OE_HUMAN_NOTE,
};

export const CET_BI_OE_SLUGS = Object.keys(CET_BI_OE_NOTES);
