import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_PI_MENDEL_NOTE } from "./mendel";
import { CB_BI_PI_MONOHYBRID_NOTE } from "./monohybrid";
import { CB_BI_PI_DIHYBRID_NOTE } from "./dihybrid";
import { CB_BI_PI_LINKAGE_NOTE } from "./linkage";
import { CB_BI_PI_POLYGENIC_NOTE } from "./polygenic";
import { CB_BI_PI_SEX_NOTE } from "./sex";
import { CB_BI_PI_MUTATION_NOTE } from "./mutation";
import { CB_BI_PI_DISORDERS_NOTE } from "./disorders";

export { CB_BI_PI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/principles-of-inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-pi-` here and `cbbpi-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_PI_NOTES: Record<string, SubtopicNote> = {
  "cbb-pi-mendel": CB_BI_PI_MENDEL_NOTE,
  "cbb-pi-monohybrid": CB_BI_PI_MONOHYBRID_NOTE,
  "cbb-pi-dihybrid": CB_BI_PI_DIHYBRID_NOTE,
  "cbb-pi-linkage": CB_BI_PI_LINKAGE_NOTE,
  "cbb-pi-polygenic": CB_BI_PI_POLYGENIC_NOTE,
  "cbb-pi-sex": CB_BI_PI_SEX_NOTE,
  "cbb-pi-mutation": CB_BI_PI_MUTATION_NOTE,
  "cbb-pi-disorders": CB_BI_PI_DISORDERS_NOTE,
};

export const CB_BI_PI_SLUGS = Object.keys(CB_BI_PI_NOTES);
