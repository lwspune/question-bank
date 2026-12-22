import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_GIE_POPULATION_NOTE } from "./population";
import { RRB_GIE_AGRICULTURE_NOTE } from "./agriculture";
import { RRB_GIE_MINERALS_NOTE } from "./minerals";
import { RRB_GIE_TRANSPORT_NOTE } from "./transport";

export { RRB_INDIAN_ECONOMY_RESOURCES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-geography/indian-economy-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-gie-` here and `rrbgie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/indian-economy-resources.ts). Order matches `subtopicOrder`.
 */
export const RRB_INDIAN_ECONOMY_RESOURCES_NOTES: Record<string, SubtopicNote> = {
  "rrb-gie-population": RRB_GIE_POPULATION_NOTE,
  "rrb-gie-agriculture": RRB_GIE_AGRICULTURE_NOTE,
  "rrb-gie-minerals": RRB_GIE_MINERALS_NOTE,
  "rrb-gie-transport": RRB_GIE_TRANSPORT_NOTE,
};

export const RRB_INDIAN_ECONOMY_RESOURCES_SLUGS = Object.keys(RRB_INDIAN_ECONOMY_RESOURCES_NOTES);
