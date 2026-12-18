import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_S1_HT_LATENT_NOTE } from "./latent";
import { SSC_S1_HT_ANOMALOUS_NOTE } from "./anomalous";
import { SSC_S1_HT_HUMIDITY_NOTE } from "./humidity";
import { SSC_S1_HT_SPECIFIC_NOTE } from "./specific";
import { SSC_S1_HT_EXCHANGE_NOTE } from "./exchange";

export { SSC_S1_HT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-science-1/heat/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ss1-ht-` here and `ss1ht-` on concept slugs.
 *
 * 5 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_S1_HT_NOTES: Record<string, SubtopicNote> = {
  "ss1-ht-latent": SSC_S1_HT_LATENT_NOTE,
  "ss1-ht-anomalous": SSC_S1_HT_ANOMALOUS_NOTE,
  "ss1-ht-humidity": SSC_S1_HT_HUMIDITY_NOTE,
  "ss1-ht-specific": SSC_S1_HT_SPECIFIC_NOTE,
  "ss1-ht-exchange": SSC_S1_HT_EXCHANGE_NOTE,
};

export const SSC_S1_HT_SLUGS = Object.keys(SSC_S1_HT_NOTES);
