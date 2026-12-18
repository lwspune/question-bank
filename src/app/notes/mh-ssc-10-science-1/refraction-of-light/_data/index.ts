import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_RL_LAWS_NOTE } from "./laws";
import { SSC_S1_RL_DISPERSION_NOTE } from "./dispersion";
import { SSC_S1_RL_ATMOSPHERIC_NOTE } from "./atmospheric";

export { SSC_S1_RL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/refraction-of-light/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-rl-` here and `ss1rl-` on concept slugs.
 *
 * 3 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_RL_NOTES: Record<string, SubtopicNote> = {
  "ss1-rl-laws": SSC_S1_RL_LAWS_NOTE,
  "ss1-rl-dispersion": SSC_S1_RL_DISPERSION_NOTE,
  "ss1-rl-atmospheric": SSC_S1_RL_ATMOSPHERIC_NOTE,
};

export const SSC_S1_RL_SLUGS = Object.keys(SSC_S1_RL_NOTES);
