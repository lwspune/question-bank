import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_SI_BODMAS_NOTE } from "./bodmas";
import { RRB_SI_FRACTIONS_NOTE } from "./fractions";
import { RRB_SI_ROOTS_NOTE } from "./roots";
import { RRB_SI_INDICES_NOTE } from "./indices";
import { RRB_SI_SURDS_NOTE } from "./surds";

export { RRB_SURDS_INDICES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-maths/surds-indices/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-si-` here and `rrbsi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/surds-indices.ts). Order matches `subtopicOrder`.
 */
export const RRB_SURDS_INDICES_NOTES: Record<string, SubtopicNote> = {
  "rrb-si-bodmas": RRB_SI_BODMAS_NOTE,
  "rrb-si-fractions": RRB_SI_FRACTIONS_NOTE,
  "rrb-si-roots": RRB_SI_ROOTS_NOTE,
  "rrb-si-indices": RRB_SI_INDICES_NOTE,
  "rrb-si-surds": RRB_SI_SURDS_NOTE,
};

export const RRB_SURDS_INDICES_SLUGS = Object.keys(RRB_SURDS_INDICES_NOTES);
