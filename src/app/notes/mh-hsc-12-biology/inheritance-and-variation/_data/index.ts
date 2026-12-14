import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_IV_HEREDITY_NOTE } from "./heredity";
import { HSC_BI_IV_TERMINOLOGY_NOTE } from "./terminology";
import { HSC_BI_IV_LAWS_NOTE } from "./laws";
import { HSC_BI_IV_CROSSES_NOTE } from "./crosses";
import { HSC_BI_IV_DEVIATIONS_NOTE } from "./deviations";
import { HSC_BI_IV_THEORY_NOTE } from "./theory";
import { HSC_BI_IV_CHROMOSOMES_NOTE } from "./chromosomes";
import { HSC_BI_IV_LINKAGE_NOTE } from "./linkage";
import { HSC_BI_IV_AUTOSOMAL_NOTE } from "./autosomal";
import { HSC_BI_IV_SEX_LINKED_NOTE } from "./sex-linked";
import { HSC_BI_IV_SEX_DETERMINATION_NOTE } from "./sex-determination";
import { HSC_BI_IV_DISORDERS_NOTE } from "./disorders";

export { HSC_BI_IV_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-iv-` here and `hscbiv-` on concept slugs.
 *
 * 12 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_IV_NOTES: Record<string, SubtopicNote> = {
  "hscb-iv-heredity": HSC_BI_IV_HEREDITY_NOTE,
  "hscb-iv-terminology": HSC_BI_IV_TERMINOLOGY_NOTE,
  "hscb-iv-laws": HSC_BI_IV_LAWS_NOTE,
  "hscb-iv-crosses": HSC_BI_IV_CROSSES_NOTE,
  "hscb-iv-deviations": HSC_BI_IV_DEVIATIONS_NOTE,
  "hscb-iv-theory": HSC_BI_IV_THEORY_NOTE,
  "hscb-iv-chromosomes": HSC_BI_IV_CHROMOSOMES_NOTE,
  "hscb-iv-linkage": HSC_BI_IV_LINKAGE_NOTE,
  "hscb-iv-autosomal": HSC_BI_IV_AUTOSOMAL_NOTE,
  "hscb-iv-sex-linked": HSC_BI_IV_SEX_LINKED_NOTE,
  "hscb-iv-sex-determination": HSC_BI_IV_SEX_DETERMINATION_NOTE,
  "hscb-iv-disorders": HSC_BI_IV_DISORDERS_NOTE,
};

export const HSC_BI_IV_SLUGS = Object.keys(HSC_BI_IV_NOTES);
