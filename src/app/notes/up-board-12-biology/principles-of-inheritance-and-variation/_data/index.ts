import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_PI_MENDEL_NOTE } from "./mendel";
import { UP_BI_PI_MONOHYBRID_NOTE } from "./monohybrid";
import { UP_BI_PI_DIHYBRID_NOTE } from "./dihybrid";
import { UP_BI_PI_LINKAGE_NOTE } from "./linkage";
import { UP_BI_PI_POLYGENIC_NOTE } from "./polygenic";
import { UP_BI_PI_SEX_NOTE } from "./sex";
import { UP_BI_PI_MUTATION_NOTE } from "./mutation";
import { UP_BI_PI_DISORDERS_NOTE } from "./disorders";

export { UP_BI_PI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/principles-of-inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-pi-` here and `upbpi-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_PI_NOTES: Record<string, SubtopicNote> = {
  "upb-pi-mendel": UP_BI_PI_MENDEL_NOTE,
  "upb-pi-monohybrid": UP_BI_PI_MONOHYBRID_NOTE,
  "upb-pi-dihybrid": UP_BI_PI_DIHYBRID_NOTE,
  "upb-pi-linkage": UP_BI_PI_LINKAGE_NOTE,
  "upb-pi-polygenic": UP_BI_PI_POLYGENIC_NOTE,
  "upb-pi-sex": UP_BI_PI_SEX_NOTE,
  "upb-pi-mutation": UP_BI_PI_MUTATION_NOTE,
  "upb-pi-disorders": UP_BI_PI_DISORDERS_NOTE,
};

export const UP_BI_PI_SLUGS = Object.keys(UP_BI_PI_NOTES);
