import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_BC_LEVELS_NOTE } from "./levels";
import { HSC_BI_BC_PATTERNS_NOTE } from "./patterns";
import { HSC_BI_BC_LOSS_NOTE } from "./loss";
import { HSC_BI_BC_CONSERVATION_NOTE } from "./conservation";
import { HSC_BI_BC_POLLUTION_NOTE } from "./pollution";
import { HSC_BI_BC_GREENHOUSE_NOTE } from "./greenhouse";
import { HSC_BI_BC_OZONE_NOTE } from "./ozone";
import { HSC_BI_BC_DEFORESTATION_NOTE } from "./deforestation";

export { HSC_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/biodiversity-conservation-and-environmental-issues/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-bc-` here and `hscbbc-` on concept slugs.
 *
 * 8 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "hscb-bc-levels": HSC_BI_BC_LEVELS_NOTE,
  "hscb-bc-patterns": HSC_BI_BC_PATTERNS_NOTE,
  "hscb-bc-loss": HSC_BI_BC_LOSS_NOTE,
  "hscb-bc-conservation": HSC_BI_BC_CONSERVATION_NOTE,
  "hscb-bc-pollution": HSC_BI_BC_POLLUTION_NOTE,
  "hscb-bc-greenhouse": HSC_BI_BC_GREENHOUSE_NOTE,
  "hscb-bc-ozone": HSC_BI_BC_OZONE_NOTE,
  "hscb-bc-deforestation": HSC_BI_BC_DEFORESTATION_NOTE,
};

export const HSC_BI_BC_SLUGS = Object.keys(HSC_BI_BC_NOTES);
