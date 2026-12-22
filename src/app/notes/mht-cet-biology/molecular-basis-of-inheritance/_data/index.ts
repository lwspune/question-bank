import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_MB_DISCOVERY_NOTE } from "./discovery";
import { CET_BI_MB_GENETIC_MATERIAL_NOTE } from "./genetic-material";
import { CET_BI_MB_PACKAGING_NOTE } from "./packaging";
import { CET_BI_MB_REPLICATION_NOTE } from "./replication";
import { CET_BI_MB_PROTEIN_SYNTHESIS_NOTE } from "./protein-synthesis";
import { CET_BI_MB_REGULATION_NOTE } from "./regulation";
import { CET_BI_MB_OPERON_NOTE } from "./operon";
import { CET_BI_MB_GENOMICS_NOTE } from "./genomics";
import { CET_BI_MB_HGP_NOTE } from "./hgp";
import { CET_BI_MB_FINGERPRINTING_NOTE } from "./fingerprinting";

export { CET_BI_MB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/molecular-basis-of-inheritance/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-mb-` here and `cetbmb-` on concept slugs.
 *
 * 10 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_MB_NOTES: Record<string, SubtopicNote> = {
  "cetb-mb-discovery": CET_BI_MB_DISCOVERY_NOTE,
  "cetb-mb-genetic-material": CET_BI_MB_GENETIC_MATERIAL_NOTE,
  "cetb-mb-packaging": CET_BI_MB_PACKAGING_NOTE,
  "cetb-mb-replication": CET_BI_MB_REPLICATION_NOTE,
  "cetb-mb-protein-synthesis": CET_BI_MB_PROTEIN_SYNTHESIS_NOTE,
  "cetb-mb-regulation": CET_BI_MB_REGULATION_NOTE,
  "cetb-mb-operon": CET_BI_MB_OPERON_NOTE,
  "cetb-mb-genomics": CET_BI_MB_GENOMICS_NOTE,
  "cetb-mb-hgp": CET_BI_MB_HGP_NOTE,
  "cetb-mb-fingerprinting": CET_BI_MB_FINGERPRINTING_NOTE,
};

export const CET_BI_MB_SLUGS = Object.keys(CET_BI_MB_NOTES);
