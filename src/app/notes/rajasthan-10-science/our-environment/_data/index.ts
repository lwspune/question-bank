import type { SubtopicNote } from "@/app/notes/_types";
import { RT_SC_OE_ECOSYSTEM_NOTE } from "./ecosystem";
import { RT_SC_OE_FOOD_CHAINS_NOTE } from "./food-chains";
import { RT_SC_OE_OZONE_NOTE } from "./ozone";
import { RT_SC_OE_WASTE_NOTE } from "./waste";

export { RT_SC_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-10-science/our-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rts-oe-` here and `rtsoe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RT_SC_OE_NOTES: Record<string, SubtopicNote> = {
  "rts-oe-ecosystem": RT_SC_OE_ECOSYSTEM_NOTE,
  "rts-oe-food-chains": RT_SC_OE_FOOD_CHAINS_NOTE,
  "rts-oe-ozone": RT_SC_OE_OZONE_NOTE,
  "rts-oe-waste": RT_SC_OE_WASTE_NOTE,
};

export const RT_SC_OE_SLUGS = Object.keys(RT_SC_OE_NOTES);
