import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_LR_ARGUMENTS_NOTE } from "./arguments";
import { UGN_LR_DEDUCTIVE_NOTE } from "./deductive";
import { UGN_LR_ANALOGY_NOTE } from "./analogy";
import { UGN_LR_PRAMANAS_NOTE } from "./pramanas";
import { UGN_LR_ANUMANA_NOTE } from "./anumana";

export { UGN_LR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/logical-reasoning/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-lr-` here and `ugnlr-` on concept slugs.
 *
 * 5 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_LR_NOTES: Record<string, SubtopicNote> = {
  "ugn-lr-arguments": UGN_LR_ARGUMENTS_NOTE,
  "ugn-lr-deductive": UGN_LR_DEDUCTIVE_NOTE,
  "ugn-lr-analogy": UGN_LR_ANALOGY_NOTE,
  "ugn-lr-pramanas": UGN_LR_PRAMANAS_NOTE,
  "ugn-lr-anumana": UGN_LR_ANUMANA_NOTE,
};

export const UGN_LR_SLUGS = Object.keys(UGN_LR_NOTES);
