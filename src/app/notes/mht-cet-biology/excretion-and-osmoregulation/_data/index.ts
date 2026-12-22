import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_EO_PRODUCTS_NOTE } from "./products";
import { CET_BI_EO_SYSTEM_NOTE } from "./system";
import { CET_BI_EO_URINE_NOTE } from "./urine";
import { CET_BI_EO_CONCENTRATION_NOTE } from "./concentration";
import { CET_BI_EO_OSMOREGULATION_NOTE } from "./osmoregulation";
import { CET_BI_EO_ORGANS_NOTE } from "./organs";
import { CET_BI_EO_DISORDERS_NOTE } from "./disorders";

export { CET_BI_EO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/excretion-and-osmoregulation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-eo-` here and `cetbeo-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_EO_NOTES: Record<string, SubtopicNote> = {
  "cetb-eo-products": CET_BI_EO_PRODUCTS_NOTE,
  "cetb-eo-system": CET_BI_EO_SYSTEM_NOTE,
  "cetb-eo-urine": CET_BI_EO_URINE_NOTE,
  "cetb-eo-concentration": CET_BI_EO_CONCENTRATION_NOTE,
  "cetb-eo-osmoregulation": CET_BI_EO_OSMOREGULATION_NOTE,
  "cetb-eo-organs": CET_BI_EO_ORGANS_NOTE,
  "cetb-eo-disorders": CET_BI_EO_DISORDERS_NOTE,
};

export const CET_BI_EO_SLUGS = Object.keys(CET_BI_EO_NOTES);
