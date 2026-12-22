import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_PI_MENDEL_NOTE } from "./mendel";
import { MP_BI_PI_ONEGENE_NOTE } from "./onegene";
import { MP_BI_PI_TWOGENES_NOTE } from "./twogenes";
import { MP_BI_PI_LINKAGE_NOTE } from "./linkage";
import { MP_BI_PI_SEX_NOTE } from "./sex";
import { MP_BI_PI_MUTATION_NOTE } from "./mutation";
import { MP_BI_PI_DISORDERS_NOTE } from "./disorders";

export { MP_BI_PI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/principles-of-inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-pi-` here and `mpbpi-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_PI_NOTES: Record<string, SubtopicNote> = {
  "mpb-pi-mendel": MP_BI_PI_MENDEL_NOTE,
  "mpb-pi-onegene": MP_BI_PI_ONEGENE_NOTE,
  "mpb-pi-twogenes": MP_BI_PI_TWOGENES_NOTE,
  "mpb-pi-linkage": MP_BI_PI_LINKAGE_NOTE,
  "mpb-pi-sex": MP_BI_PI_SEX_NOTE,
  "mpb-pi-mutation": MP_BI_PI_MUTATION_NOTE,
  "mpb-pi-disorders": MP_BI_PI_DISORDERS_NOTE,
};

export const MP_BI_PI_SLUGS = Object.keys(MP_BI_PI_NOTES);
