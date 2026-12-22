import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_TG_VALUES_NOTE } from "./values";
import { RRU_TG_IDENTITIES_NOTE } from "./identities";

export { RRU_TRIGONOMETRY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-maths/trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-tg-` here and `rrutg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/trigonometry.ts). Order matches `subtopicOrder`.
 */
export const RRU_TRIGONOMETRY_NOTES: Record<string, SubtopicNote> = {
  "rru-tg-values": RRU_TG_VALUES_NOTE,
  "rru-tg-identities": RRU_TG_IDENTITIES_NOTE,
};

export const RRU_TRIGONOMETRY_SLUGS = Object.keys(RRU_TRIGONOMETRY_NOTES);
