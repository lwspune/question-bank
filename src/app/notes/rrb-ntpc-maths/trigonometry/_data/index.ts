import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_TG_TRIANGLE_NOTE } from "./triangle";
import { RRB_TG_IDENTITIES_NOTE } from "./identities";

export { RRB_TRIGONOMETRY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/trigonometry/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-tg-` here and `rrbtg-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/trigonometry.ts). Order matches `subtopicOrder`.
 */
export const RRB_TRIGONOMETRY_NOTES: Record<string, SubtopicNote> = {
  "rrb-tg-triangle": RRB_TG_TRIANGLE_NOTE,
  "rrb-tg-identities": RRB_TG_IDENTITIES_NOTE,
};

export const RRB_TRIGONOMETRY_SLUGS = Object.keys(RRB_TRIGONOMETRY_NOTES);
