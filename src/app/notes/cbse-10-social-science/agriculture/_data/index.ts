import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SS_AG_ECONOMY_NOTE } from "./economy";
import { CT_SS_AG_FARMING_NOTE } from "./farming";
import { CT_SS_AG_SEASONS_NOTE } from "./seasons";
import { CT_SS_AG_CROPS_NOTE } from "./crops";
import { CT_SS_AG_REFORMS_NOTE } from "./reforms";

export { CT_SS_AG_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-social-science/agriculture/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `ctx-ag-` here and `ctxag-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SS_AG_NOTES: Record<string, SubtopicNote> = {
  "ctx-ag-economy": CT_SS_AG_ECONOMY_NOTE,
  "ctx-ag-farming": CT_SS_AG_FARMING_NOTE,
  "ctx-ag-seasons": CT_SS_AG_SEASONS_NOTE,
  "ctx-ag-crops": CT_SS_AG_CROPS_NOTE,
  "ctx-ag-reforms": CT_SS_AG_REFORMS_NOTE,
};

export const CT_SS_AG_SLUGS = Object.keys(CT_SS_AG_NOTES);
