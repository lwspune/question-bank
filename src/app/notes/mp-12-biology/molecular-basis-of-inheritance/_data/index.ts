import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_MB_DNA_NOTE } from "./dna";
import { MP_BI_MB_SEARCH_NOTE } from "./search";
import { MP_BI_MB_RNAWORLD_NOTE } from "./rnaworld";
import { MP_BI_MB_TRANSCRIPTION_NOTE } from "./transcription";
import { MP_BI_MB_CODE_NOTE } from "./code";
import { MP_BI_MB_REGULATION_NOTE } from "./regulation";
import { MP_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { MP_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-mb-` here and `mpbmb-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "mpb-mb-dna": MP_BI_MB_DNA_NOTE,
  "mpb-mb-search": MP_BI_MB_SEARCH_NOTE,
  "mpb-mb-rnaworld": MP_BI_MB_RNAWORLD_NOTE,
  "mpb-mb-transcription": MP_BI_MB_TRANSCRIPTION_NOTE,
  "mpb-mb-code": MP_BI_MB_CODE_NOTE,
  "mpb-mb-regulation": MP_BI_MB_REGULATION_NOTE,
  "mpb-mb-fingerprinting": MP_BI_MB_FINGERPRINTING_NOTE,
};

export const MP_BI_MB_SLUGS = Object.keys(MP_BI_MB_NOTES);
