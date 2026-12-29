import type { SubtopicNote } from "@/app/notes/_types";
import { KCC_SN_MIXTURES_NOTE } from "./mixtures";
import { KCC_SN_VAPOUR_NOTE } from "./vapour";
import { KCC_SN_OSMOSIS_NOTE } from "./osmosis";

export { KCC_SN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-chemistry/solutions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcc-sn-` here and `kccsn-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCC_SN_NOTES: Record<string, SubtopicNote> = {
  "kcc-sn-mixtures": KCC_SN_MIXTURES_NOTE,
  "kcc-sn-vapour": KCC_SN_VAPOUR_NOTE,
  "kcc-sn-osmosis": KCC_SN_OSMOSIS_NOTE,
};

export const KCC_SN_SLUGS = Object.keys(KCC_SN_NOTES);
