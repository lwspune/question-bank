import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_PI_LAWS_NOTE } from "./laws";
import { BH_BI_PI_ONEGENE_NOTE } from "./onegene";
import { BH_BI_PI_TWOGENES_NOTE } from "./twogenes";
import { BH_BI_PI_CHROMOSOMES_NOTE } from "./chromosomes";
import { BH_BI_PI_POLYGENES_NOTE } from "./polygenes";
import { BH_BI_PI_SEXES_NOTE } from "./sexes";
import { BH_BI_PI_MUTATIONS_NOTE } from "./mutations";
import { BH_BI_PI_DISORDERS_NOTE } from "./disorders";

export { BH_BI_PI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/principles-of-inheritance-and-variation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-pi-` here and `bhbpi-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_PI_NOTES: Record<string, SubtopicNote> = {
  "bhb-pi-laws": BH_BI_PI_LAWS_NOTE,
  "bhb-pi-onegene": BH_BI_PI_ONEGENE_NOTE,
  "bhb-pi-twogenes": BH_BI_PI_TWOGENES_NOTE,
  "bhb-pi-chromosomes": BH_BI_PI_CHROMOSOMES_NOTE,
  "bhb-pi-polygenes": BH_BI_PI_POLYGENES_NOTE,
  "bhb-pi-sexes": BH_BI_PI_SEXES_NOTE,
  "bhb-pi-mutations": BH_BI_PI_MUTATIONS_NOTE,
  "bhb-pi-disorders": BH_BI_PI_DISORDERS_NOTE,
};

export const BH_BI_PI_SLUGS = Object.keys(BH_BI_PI_NOTES);
