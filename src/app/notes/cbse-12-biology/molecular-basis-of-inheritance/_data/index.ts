import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_MB_DNA_NOTE } from "./dna";
import { CB_BI_MB_SEARCH_NOTE } from "./search";
import { CB_BI_MB_REPLICATION_NOTE } from "./replication";
import { CB_BI_MB_TRANSCRIPTION_NOTE } from "./transcription";
import { CB_BI_MB_CODE_NOTE } from "./code";
import { CB_BI_MB_TRANSLATION_NOTE } from "./translation";
import { CB_BI_MB_REGULATION_NOTE } from "./regulation";
import { CB_BI_MB_GENOME_NOTE } from "./genome";
import { CB_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { CB_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-mb-` here and `cbbmb-` on concept slugs.
 *
 * 9 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "cbb-mb-dna": CB_BI_MB_DNA_NOTE,
  "cbb-mb-search": CB_BI_MB_SEARCH_NOTE,
  "cbb-mb-replication": CB_BI_MB_REPLICATION_NOTE,
  "cbb-mb-transcription": CB_BI_MB_TRANSCRIPTION_NOTE,
  "cbb-mb-code": CB_BI_MB_CODE_NOTE,
  "cbb-mb-translation": CB_BI_MB_TRANSLATION_NOTE,
  "cbb-mb-regulation": CB_BI_MB_REGULATION_NOTE,
  "cbb-mb-genome": CB_BI_MB_GENOME_NOTE,
  "cbb-mb-fingerprinting": CB_BI_MB_FINGERPRINTING_NOTE,
};

export const CB_BI_MB_SLUGS = Object.keys(CB_BI_MB_NOTES);
