import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_MB_DNA_NOTE } from "./dna";
import { UP_BI_MB_SEARCH_NOTE } from "./search";
import { UP_BI_MB_RNA_NOTE } from "./rna";
import { UP_BI_MB_REPLICATION_NOTE } from "./replication";
import { UP_BI_MB_TRANSCRIPTION_NOTE } from "./transcription";
import { UP_BI_MB_CODE_NOTE } from "./code";
import { UP_BI_MB_TRANSLATION_NOTE } from "./translation";
import { UP_BI_MB_REGULATION_NOTE } from "./regulation";
import { UP_BI_MB_GENOME_NOTE } from "./genome";
import { UP_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { UP_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-mb-` here and `upbmb-` on concept slugs.
 *
 * 10 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "upb-mb-dna": UP_BI_MB_DNA_NOTE,
  "upb-mb-search": UP_BI_MB_SEARCH_NOTE,
  "upb-mb-rna": UP_BI_MB_RNA_NOTE,
  "upb-mb-replication": UP_BI_MB_REPLICATION_NOTE,
  "upb-mb-transcription": UP_BI_MB_TRANSCRIPTION_NOTE,
  "upb-mb-code": UP_BI_MB_CODE_NOTE,
  "upb-mb-translation": UP_BI_MB_TRANSLATION_NOTE,
  "upb-mb-regulation": UP_BI_MB_REGULATION_NOTE,
  "upb-mb-genome": UP_BI_MB_GENOME_NOTE,
  "upb-mb-fingerprinting": UP_BI_MB_FINGERPRINTING_NOTE,
};

export const UP_BI_MB_SLUGS = Object.keys(UP_BI_MB_NOTES);
