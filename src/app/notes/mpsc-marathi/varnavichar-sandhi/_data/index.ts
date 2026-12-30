import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_VS_SWAR_NOTE } from "./swar";
import { MPM_VS_VYANJANE_NOTE } from "./vyanjane";
import { MPM_VS_UCCHARSTHANE_NOTE } from "./uccharsthane";
import { MPM_VS_LIPI_NOTE } from "./lipi";
import { MPM_VS_SWARSANDHI_NOTE } from "./swarsandhi";
import { MPM_VS_VYANJANSANDHI_NOTE } from "./vyanjansandhi";
import { MPM_VS_VISARGASANDHI_NOTE } from "./visargasandhi";

export { MPM_VS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/varnavichar-sandhi/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-vs-` here and `mpmvs-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_VS_NOTES: Record<string, SubtopicNote> = {
  "mpm-vs-swar": MPM_VS_SWAR_NOTE,
  "mpm-vs-vyanjane": MPM_VS_VYANJANE_NOTE,
  "mpm-vs-uccharsthane": MPM_VS_UCCHARSTHANE_NOTE,
  "mpm-vs-lipi": MPM_VS_LIPI_NOTE,
  "mpm-vs-swarsandhi": MPM_VS_SWARSANDHI_NOTE,
  "mpm-vs-vyanjansandhi": MPM_VS_VYANJANSANDHI_NOTE,
  "mpm-vs-visargasandhi": MPM_VS_VISARGASANDHI_NOTE,
};

export const MPM_VS_SLUGS = Object.keys(MPM_VS_NOTES);
