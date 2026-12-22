import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_IV_TERMINOLOGY_NOTE } from "./terminology";
import { CET_BI_IV_LAWS_NOTE } from "./laws";
import { CET_BI_IV_CROSSES_NOTE } from "./crosses";
import { CET_BI_IV_DEVIATIONS_NOTE } from "./deviations";
import { CET_BI_IV_THEORY_NOTE } from "./theory";
import { CET_BI_IV_CHROMOSOMES_NOTE } from "./chromosomes";
import { CET_BI_IV_LINKAGE_NOTE } from "./linkage";
import { CET_BI_IV_AUTOSOMAL_NOTE } from "./autosomal";
import { CET_BI_IV_SEX_LINKED_NOTE } from "./sex-linked";
import { CET_BI_IV_SEX_DETERMINATION_NOTE } from "./sex-determination";
import { CET_BI_IV_DISORDERS_NOTE } from "./disorders";

export { CET_BI_IV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-iv-` here and `cetbiv-` on concept slugs.
 *
 * 11 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_IV_NOTES: Record<string, SubtopicNote> = {
  "cetb-iv-terminology": CET_BI_IV_TERMINOLOGY_NOTE,
  "cetb-iv-laws": CET_BI_IV_LAWS_NOTE,
  "cetb-iv-crosses": CET_BI_IV_CROSSES_NOTE,
  "cetb-iv-deviations": CET_BI_IV_DEVIATIONS_NOTE,
  "cetb-iv-theory": CET_BI_IV_THEORY_NOTE,
  "cetb-iv-chromosomes": CET_BI_IV_CHROMOSOMES_NOTE,
  "cetb-iv-linkage": CET_BI_IV_LINKAGE_NOTE,
  "cetb-iv-autosomal": CET_BI_IV_AUTOSOMAL_NOTE,
  "cetb-iv-sex-linked": CET_BI_IV_SEX_LINKED_NOTE,
  "cetb-iv-sex-determination": CET_BI_IV_SEX_DETERMINATION_NOTE,
  "cetb-iv-disorders": CET_BI_IV_DISORDERS_NOTE,
};

export const CET_BI_IV_SLUGS = Object.keys(CET_BI_IV_NOTES);
