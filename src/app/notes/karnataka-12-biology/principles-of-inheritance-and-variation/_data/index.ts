import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_PI_ONEGENE_NOTE } from "./onegene";
import { KA_BI_PI_LINKAGE_NOTE } from "./linkage";
import { KA_BI_PI_PLEIOTROPY_NOTE } from "./pleiotropy";
import { KA_BI_PI_SEX_NOTE } from "./sex";
import { KA_BI_PI_DISORDERS_NOTE } from "./disorders";

export { KA_BI_PI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/principles-of-inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-pi-` here and `kabpi-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_PI_NOTES: Record<string, SubtopicNote> = {
  "kab-pi-onegene": KA_BI_PI_ONEGENE_NOTE,
  "kab-pi-linkage": KA_BI_PI_LINKAGE_NOTE,
  "kab-pi-pleiotropy": KA_BI_PI_PLEIOTROPY_NOTE,
  "kab-pi-sex": KA_BI_PI_SEX_NOTE,
  "kab-pi-disorders": KA_BI_PI_DISORDERS_NOTE,
};

export const KA_BI_PI_SLUGS = Object.keys(KA_BI_PI_NOTES);
