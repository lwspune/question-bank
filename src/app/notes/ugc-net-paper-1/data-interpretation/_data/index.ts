import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_DI_TYPES_NOTE } from "./types";
import { UGN_DI_TABLES_NOTE } from "./tables";
import { UGN_DI_GRAPHS_NOTE } from "./graphs";
import { UGN_DI_GOVERNANCE_NOTE } from "./governance";

export { UGN_DI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/data-interpretation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-di-` here and `ugndi-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_DI_NOTES: Record<string, SubtopicNote> = {
  "ugn-di-types": UGN_DI_TYPES_NOTE,
  "ugn-di-tables": UGN_DI_TABLES_NOTE,
  "ugn-di-graphs": UGN_DI_GRAPHS_NOTE,
  "ugn-di-governance": UGN_DI_GOVERNANCE_NOTE,
};

export const UGN_DI_SLUGS = Object.keys(UGN_DI_NOTES);
