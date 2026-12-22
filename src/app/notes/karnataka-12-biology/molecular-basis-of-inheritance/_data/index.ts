import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_MB_DNA_NOTE } from "./dna";
import { KA_BI_MB_SEARCH_NOTE } from "./search";
import { KA_BI_MB_TRANSCRIPTION_NOTE } from "./transcription";
import { KA_BI_MB_CODE_NOTE } from "./code";
import { KA_BI_MB_REGULATION_NOTE } from "./regulation";
import { KA_BI_MB_GENOME_NOTE } from "./genome";
import { KA_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { KA_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-mb-` here and `kabmb-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "kab-mb-dna": KA_BI_MB_DNA_NOTE,
  "kab-mb-search": KA_BI_MB_SEARCH_NOTE,
  "kab-mb-transcription": KA_BI_MB_TRANSCRIPTION_NOTE,
  "kab-mb-code": KA_BI_MB_CODE_NOTE,
  "kab-mb-regulation": KA_BI_MB_REGULATION_NOTE,
  "kab-mb-genome": KA_BI_MB_GENOME_NOTE,
  "kab-mb-fingerprinting": KA_BI_MB_FINGERPRINTING_NOTE,
};

export const KA_BI_MB_SLUGS = Object.keys(KA_BI_MB_NOTES);
