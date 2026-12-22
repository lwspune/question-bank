import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_LP_INTRO_NOTE } from "./intro";
import { RT_SC_LP_AUTOTROPHIC_NOTE } from "./autotrophic";
import { RT_SC_LP_HETEROTROPHIC_NOTE } from "./heterotrophic";
import { RT_SC_LP_RESPIRATION_NOTE } from "./respiration";
import { RT_SC_LP_TRANSPORT_NOTE } from "./transport";
import { RT_SC_LP_EXCRETION_NOTE } from "./excretion";

export { RT_SC_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/life-processes/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-lp-` here and `rtslp-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_LP_NOTES: Record<string, SubtopicNote> = {
  "rts-lp-intro": RT_SC_LP_INTRO_NOTE,
  "rts-lp-autotrophic": RT_SC_LP_AUTOTROPHIC_NOTE,
  "rts-lp-heterotrophic": RT_SC_LP_HETEROTROPHIC_NOTE,
  "rts-lp-respiration": RT_SC_LP_RESPIRATION_NOTE,
  "rts-lp-transport": RT_SC_LP_TRANSPORT_NOTE,
  "rts-lp-excretion": RT_SC_LP_EXCRETION_NOTE,
};

export const RT_SC_LP_SLUGS = Object.keys(RT_SC_LP_NOTES);
