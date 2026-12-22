import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_RE_ASEXUAL_NOTE } from "./asexual";
import { CET_BI_RE_SEXUAL_NOTE } from "./sexual";
import { CET_BI_RE_MICROSPOROGENESIS_NOTE } from "./microsporogenesis";
import { CET_BI_RE_OVULE_NOTE } from "./ovule";
import { CET_BI_RE_MEGASPOROGENESIS_NOTE } from "./megasporogenesis";
import { CET_BI_RE_POLLINATION_NOTE } from "./pollination";
import { CET_BI_RE_OUTBREEDING_NOTE } from "./outbreeding";
import { CET_BI_RE_PISTIL_NOTE } from "./pistil";
import { CET_BI_RE_FERTILIZATION_NOTE } from "./fertilization";
import { CET_BI_RE_ENDOSPERM_NOTE } from "./endosperm";
import { CET_BI_RE_EMBRYO_NOTE } from "./embryo";
import { CET_BI_RE_SEED_NOTE } from "./seed";
import { CET_BI_RE_APOMIXIS_NOTE } from "./apomixis";
import { CET_BI_RE_POLYEMBRYONY_NOTE } from "./polyembryony";

export { CET_BI_RE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/reproduction-in-lower-and-higher-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-re-` here and `cetbre-` on concept slugs.
 *
 * 14 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_RE_NOTES: Record<string, SubtopicNote> = {
  "cetb-re-asexual": CET_BI_RE_ASEXUAL_NOTE,
  "cetb-re-sexual": CET_BI_RE_SEXUAL_NOTE,
  "cetb-re-microsporogenesis": CET_BI_RE_MICROSPOROGENESIS_NOTE,
  "cetb-re-ovule": CET_BI_RE_OVULE_NOTE,
  "cetb-re-megasporogenesis": CET_BI_RE_MEGASPOROGENESIS_NOTE,
  "cetb-re-pollination": CET_BI_RE_POLLINATION_NOTE,
  "cetb-re-outbreeding": CET_BI_RE_OUTBREEDING_NOTE,
  "cetb-re-pistil": CET_BI_RE_PISTIL_NOTE,
  "cetb-re-fertilization": CET_BI_RE_FERTILIZATION_NOTE,
  "cetb-re-endosperm": CET_BI_RE_ENDOSPERM_NOTE,
  "cetb-re-embryo": CET_BI_RE_EMBRYO_NOTE,
  "cetb-re-seed": CET_BI_RE_SEED_NOTE,
  "cetb-re-apomixis": CET_BI_RE_APOMIXIS_NOTE,
  "cetb-re-polyembryony": CET_BI_RE_POLYEMBRYONY_NOTE,
};

export const CET_BI_RE_SLUGS = Object.keys(CET_BI_RE_NOTES);
