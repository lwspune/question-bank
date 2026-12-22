import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_PI_MENDEL_NOTE } from "./mendel";
import { RJ_BI_PI_ONEGENE_NOTE } from "./onegene";
import { RJ_BI_PI_TWOGENES_NOTE } from "./twogenes";
import { RJ_BI_PI_LINKAGE_NOTE } from "./linkage";
import { RJ_BI_PI_SEX_NOTE } from "./sex";
import { RJ_BI_PI_MUTATION_NOTE } from "./mutation";
import { RJ_BI_PI_DISORDERS_NOTE } from "./disorders";

export { RJ_BI_PI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/principles-of-inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-pi-` here and `rjbpi-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_PI_NOTES: Record<string, SubtopicNote> = {
  "rjb-pi-mendel": RJ_BI_PI_MENDEL_NOTE,
  "rjb-pi-onegene": RJ_BI_PI_ONEGENE_NOTE,
  "rjb-pi-twogenes": RJ_BI_PI_TWOGENES_NOTE,
  "rjb-pi-linkage": RJ_BI_PI_LINKAGE_NOTE,
  "rjb-pi-sex": RJ_BI_PI_SEX_NOTE,
  "rjb-pi-mutation": RJ_BI_PI_MUTATION_NOTE,
  "rjb-pi-disorders": RJ_BI_PI_DISORDERS_NOTE,
};

export const RJ_BI_PI_SLUGS = Object.keys(RJ_BI_PI_NOTES);
