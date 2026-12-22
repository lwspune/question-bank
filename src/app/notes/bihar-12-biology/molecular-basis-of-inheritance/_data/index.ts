import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_MB_DNA_NOTE } from "./dna";
import { BH_BI_MB_SEARCH_NOTE } from "./search";
import { BH_BI_MB_RNA_NOTE } from "./rna";
import { BH_BI_MB_REPLICATION_NOTE } from "./replication";
import { BH_BI_MB_TRANSCRIPTION_NOTE } from "./transcription";
import { BH_BI_MB_CODE_NOTE } from "./code";
import { BH_BI_MB_TRANSLATION_NOTE } from "./translation";
import { BH_BI_MB_REGULATION_NOTE } from "./regulation";
import { BH_BI_MB_GENOME_NOTE } from "./genome";
import { BH_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { BH_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-mb-` here and `bhbmb-` on concept slugs.
 *
 * 10 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "bhb-mb-dna": BH_BI_MB_DNA_NOTE,
  "bhb-mb-search": BH_BI_MB_SEARCH_NOTE,
  "bhb-mb-rna": BH_BI_MB_RNA_NOTE,
  "bhb-mb-replication": BH_BI_MB_REPLICATION_NOTE,
  "bhb-mb-transcription": BH_BI_MB_TRANSCRIPTION_NOTE,
  "bhb-mb-code": BH_BI_MB_CODE_NOTE,
  "bhb-mb-translation": BH_BI_MB_TRANSLATION_NOTE,
  "bhb-mb-regulation": BH_BI_MB_REGULATION_NOTE,
  "bhb-mb-genome": BH_BI_MB_GENOME_NOTE,
  "bhb-mb-fingerprinting": BH_BI_MB_FINGERPRINTING_NOTE,
};

export const BH_BI_MB_SLUGS = Object.keys(BH_BI_MB_NOTES);
