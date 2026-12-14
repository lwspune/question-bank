import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_MB_GENETIC_MATERIAL_NOTE } from "./genetic-material";
import { HSC_BI_MB_PACKAGING_NOTE } from "./packaging";
import { HSC_BI_MB_REPLICATION_NOTE } from "./replication";
import { HSC_BI_MB_PROTEIN_SYNTHESIS_NOTE } from "./protein-synthesis";
import { HSC_BI_MB_OPERON_NOTE } from "./operon";
import { HSC_BI_MB_GENOMICS_NOTE } from "./genomics";
import { HSC_BI_MB_HGP_NOTE } from "./hgp";
import { HSC_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { HSC_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-mb-` here and `hscbmb-` on concept slugs.
 *
 * 8 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "hscb-mb-genetic-material": HSC_BI_MB_GENETIC_MATERIAL_NOTE,
  "hscb-mb-packaging": HSC_BI_MB_PACKAGING_NOTE,
  "hscb-mb-replication": HSC_BI_MB_REPLICATION_NOTE,
  "hscb-mb-protein-synthesis": HSC_BI_MB_PROTEIN_SYNTHESIS_NOTE,
  "hscb-mb-operon": HSC_BI_MB_OPERON_NOTE,
  "hscb-mb-genomics": HSC_BI_MB_GENOMICS_NOTE,
  "hscb-mb-hgp": HSC_BI_MB_HGP_NOTE,
  "hscb-mb-fingerprinting": HSC_BI_MB_FINGERPRINTING_NOTE,
};

export const HSC_BI_MB_SLUGS = Object.keys(HSC_BI_MB_NOTES);
