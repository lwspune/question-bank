import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_HME_KINGDOMS_NOTE } from "./kingdoms";
import { RRB_HME_SULTANATE_NOTE } from "./sultanate";
import { RRB_HME_ARCHITECTURE_NOTE } from "./architecture";
import { RRB_HME_LITERATURE_NOTE } from "./literature";

export { RRB_MEDIEVAL_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-history/medieval-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-hme-` here and `rrbhme-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/medieval-india.ts). Order matches `subtopicOrder`.
 */
export const RRB_MEDIEVAL_INDIA_NOTES: Record<string, SubtopicNote> = {
  "rrb-hme-kingdoms": RRB_HME_KINGDOMS_NOTE,
  "rrb-hme-sultanate": RRB_HME_SULTANATE_NOTE,
  "rrb-hme-architecture": RRB_HME_ARCHITECTURE_NOTE,
  "rrb-hme-literature": RRB_HME_LITERATURE_NOTE,
};

export const RRB_MEDIEVAL_INDIA_SLUGS = Object.keys(RRB_MEDIEVAL_INDIA_NOTES);
