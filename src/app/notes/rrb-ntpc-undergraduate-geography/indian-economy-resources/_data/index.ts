import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_GIE_FARMING_NOTE } from "./farming";
import { RRU_GIE_RESOURCES_NOTE } from "./resources";
import { RRU_GIE_INDUSTRY_NOTE } from "./industry";
import { RRU_GIE_PEOPLE_NOTE } from "./people";

export { RRU_INDIAN_ECONOMY_RESOURCES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-geography/indian-economy-resources/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rru-gie-` here and `rrugie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/indian-economy-resources.ts). Order matches `subtopicOrder`.
 */
export const RRU_INDIAN_ECONOMY_RESOURCES_NOTES: Record<string, SubtopicNote> = {
  "rru-gie-farming": RRU_GIE_FARMING_NOTE,
  "rru-gie-resources": RRU_GIE_RESOURCES_NOTE,
  "rru-gie-industry": RRU_GIE_INDUSTRY_NOTE,
  "rru-gie-people": RRU_GIE_PEOPLE_NOTE,
};

export const RRU_INDIAN_ECONOMY_RESOURCES_SLUGS = Object.keys(RRU_INDIAN_ECONOMY_RESOURCES_NOTES);
