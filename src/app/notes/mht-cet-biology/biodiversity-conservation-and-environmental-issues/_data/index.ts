import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_BC_LEVELS_NOTE } from "./levels";
import { CET_BI_BC_PATTERNS_NOTE } from "./patterns";
import { CET_BI_BC_SCENARIO_NOTE } from "./scenario";
import { CET_BI_BC_LOSS_NOTE } from "./loss";
import { CET_BI_BC_CONSERVATION_NOTE } from "./conservation";
import { CET_BI_BC_ACT_NOTE } from "./act";
import { CET_BI_BC_POLLUTION_NOTE } from "./pollution";
import { CET_BI_BC_GREENHOUSE_NOTE } from "./greenhouse";
import { CET_BI_BC_OZONE_NOTE } from "./ozone";
import { CET_BI_BC_DEFORESTATION_NOTE } from "./deforestation";
import { CET_BI_BC_HARIT_NOTE } from "./harit";

export { CET_BI_BC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/biodiversity-conservation-and-environmental-issues/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-bc-` here and `cetbbc-` on concept slugs.
 *
 * 11 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_BC_NOTES: Record<string, SubtopicNote> = {
  "cetb-bc-levels": CET_BI_BC_LEVELS_NOTE,
  "cetb-bc-patterns": CET_BI_BC_PATTERNS_NOTE,
  "cetb-bc-scenario": CET_BI_BC_SCENARIO_NOTE,
  "cetb-bc-loss": CET_BI_BC_LOSS_NOTE,
  "cetb-bc-conservation": CET_BI_BC_CONSERVATION_NOTE,
  "cetb-bc-act": CET_BI_BC_ACT_NOTE,
  "cetb-bc-pollution": CET_BI_BC_POLLUTION_NOTE,
  "cetb-bc-greenhouse": CET_BI_BC_GREENHOUSE_NOTE,
  "cetb-bc-ozone": CET_BI_BC_OZONE_NOTE,
  "cetb-bc-deforestation": CET_BI_BC_DEFORESTATION_NOTE,
  "cetb-bc-harit": CET_BI_BC_HARIT_NOTE,
};

export const CET_BI_BC_SLUGS = Object.keys(CET_BI_BC_NOTES);
