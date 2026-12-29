import type { SubtopicNote } from "@/app/notes/_types";
import { KEP_TH_EXPANSION_NOTE } from "./expansion";
import { KEP_TH_HEAT_NOTE } from "./heat";
import { KEP_TH_TRANSFER_NOTE } from "./transfer";

export { KEP_TH_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-physics/thermal-properties-of-matter/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kep-th-` here and `kepth-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEP_TH_NOTES: Record<string, SubtopicNote> = {
  "kep-th-expansion": KEP_TH_EXPANSION_NOTE,
  "kep-th-heat": KEP_TH_HEAT_NOTE,
  "kep-th-transfer": KEP_TH_TRANSFER_NOTE,
};

export const KEP_TH_SLUGS = Object.keys(KEP_TH_NOTES);
