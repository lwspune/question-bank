import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_MB_DNA_NOTE } from "./dna";
import { RJ_BI_MB_REPLICATION_NOTE } from "./replication";
import { RJ_BI_MB_TRANSCRIPTION_NOTE } from "./transcription";
import { RJ_BI_MB_CODE_NOTE } from "./code";
import { RJ_BI_MB_TRANSLATION_NOTE } from "./translation";
import { RJ_BI_MB_REGULATION_NOTE } from "./regulation";
import { RJ_BI_MB_GENOME_NOTE } from "./genome";
import { RJ_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { RJ_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-mb-` here and `rjbmb-` on concept slugs.
 *
 * 8 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "rjb-mb-dna": RJ_BI_MB_DNA_NOTE,
  "rjb-mb-replication": RJ_BI_MB_REPLICATION_NOTE,
  "rjb-mb-transcription": RJ_BI_MB_TRANSCRIPTION_NOTE,
  "rjb-mb-code": RJ_BI_MB_CODE_NOTE,
  "rjb-mb-translation": RJ_BI_MB_TRANSLATION_NOTE,
  "rjb-mb-regulation": RJ_BI_MB_REGULATION_NOTE,
  "rjb-mb-genome": RJ_BI_MB_GENOME_NOTE,
  "rjb-mb-fingerprinting": RJ_BI_MB_FINGERPRINTING_NOTE,
};

export const RJ_BI_MB_SLUGS = Object.keys(RJ_BI_MB_NOTES);
