import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_RP_ASEXUAL_NOTE } from "./asexual";
import { HSC_BI_RP_SEXUAL_NOTE } from "./sexual";
import { HSC_BI_RP_MICROSPOROGENESIS_NOTE } from "./microsporogenesis";
import { HSC_BI_RP_OVULE_NOTE } from "./ovule";
import { HSC_BI_RP_MEGASPOROGENESIS_NOTE } from "./megasporogenesis";
import { HSC_BI_RP_POLLINATION_NOTE } from "./pollination";
import { HSC_BI_RP_OUTBREEDING_NOTE } from "./outbreeding";
import { HSC_BI_RP_PISTIL_NOTE } from "./pistil";
import { HSC_BI_RP_FERTILIZATION_NOTE } from "./fertilization";
import { HSC_BI_RP_ENDOSPERM_NOTE } from "./endosperm";
import { HSC_BI_RP_EMBRYO_NOTE } from "./embryo";
import { HSC_BI_RP_SEED_NOTE } from "./seed";
import { HSC_BI_RP_APOMIXIS_NOTE } from "./apomixis";
import { HSC_BI_RP_PARTHENOCARPY_NOTE } from "./parthenocarpy";
import { HSC_BI_RP_POLYEMBRYONY_NOTE } from "./polyembryony";

export { HSC_BI_RP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/reproduction-in-lower-and-higher-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-rp-` here and `hscbrp-` on concept slugs.
 *
 * 15 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_RP_NOTES: Record<string, SubtopicNote> = {
  "hscb-rp-asexual": HSC_BI_RP_ASEXUAL_NOTE,
  "hscb-rp-sexual": HSC_BI_RP_SEXUAL_NOTE,
  "hscb-rp-microsporogenesis": HSC_BI_RP_MICROSPOROGENESIS_NOTE,
  "hscb-rp-ovule": HSC_BI_RP_OVULE_NOTE,
  "hscb-rp-megasporogenesis": HSC_BI_RP_MEGASPOROGENESIS_NOTE,
  "hscb-rp-pollination": HSC_BI_RP_POLLINATION_NOTE,
  "hscb-rp-outbreeding": HSC_BI_RP_OUTBREEDING_NOTE,
  "hscb-rp-pistil": HSC_BI_RP_PISTIL_NOTE,
  "hscb-rp-fertilization": HSC_BI_RP_FERTILIZATION_NOTE,
  "hscb-rp-endosperm": HSC_BI_RP_ENDOSPERM_NOTE,
  "hscb-rp-embryo": HSC_BI_RP_EMBRYO_NOTE,
  "hscb-rp-seed": HSC_BI_RP_SEED_NOTE,
  "hscb-rp-apomixis": HSC_BI_RP_APOMIXIS_NOTE,
  "hscb-rp-parthenocarpy": HSC_BI_RP_PARTHENOCARPY_NOTE,
  "hscb-rp-polyembryony": HSC_BI_RP_POLYEMBRYONY_NOTE,
};

export const HSC_BI_RP_SLUGS = Object.keys(HSC_BI_RP_NOTES);
