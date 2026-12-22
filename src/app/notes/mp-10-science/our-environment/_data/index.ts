import type { SubtopicNote } from "@/app/notes/_types";
import { MT_SC_OE_FOOD_CHAINS_NOTE } from "./food-chains";
import { MT_SC_OE_OZONE_NOTE } from "./ozone";
import { MT_SC_OE_WASTE_NOTE } from "./waste";

export { MT_SC_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-10-science/our-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mts-oe-` here and `mtsoe-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MT_SC_OE_NOTES: Record<string, SubtopicNote> = {
  "mts-oe-food-chains": MT_SC_OE_FOOD_CHAINS_NOTE,
  "mts-oe-ozone": MT_SC_OE_OZONE_NOTE,
  "mts-oe-waste": MT_SC_OE_WASTE_NOTE,
};

export const MT_SC_OE_SLUGS = Object.keys(MT_SC_OE_NOTES);
