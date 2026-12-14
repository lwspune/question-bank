import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_ME_SOUTH_NOTE } from "./south";
import { MPSCS_ME_SULTANATE_NOTE } from "./sultanate";
import { MPSCS_ME_MUGHALS_NOTE } from "./mughals";
import { MPSCS_ME_MARATHAS_NOTE } from "./marathas";

export { MPSCS_MEDIEVAL_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/medieval-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-me-` here and `mpscsme-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/medieval-india.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_MEDIEVAL_INDIA_NOTES: Record<string, SubtopicNote> = {
  "mpscs-me-south": MPSCS_ME_SOUTH_NOTE,
  "mpscs-me-sultanate": MPSCS_ME_SULTANATE_NOTE,
  "mpscs-me-mughals": MPSCS_ME_MUGHALS_NOTE,
  "mpscs-me-marathas": MPSCS_ME_MARATHAS_NOTE,
};

export const MPSCS_MEDIEVAL_INDIA_SLUGS = Object.keys(MPSCS_MEDIEVAL_INDIA_NOTES);
