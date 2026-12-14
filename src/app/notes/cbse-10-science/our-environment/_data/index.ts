import type { SubtopicNote } from "@/app/notes/_types";
import { CT_SC_OE_ECOSYSTEM_NOTE } from "./ecosystem";
import { CT_SC_OE_FOOD_CHAINS_NOTE } from "./food-chains";
import { CT_SC_OE_OZONE_NOTE } from "./ozone";
import { CT_SC_OE_WASTE_NOTE } from "./waste";

export { CT_SC_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-10-science/our-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cts-oe-` here and `ctsoe-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CT_SC_OE_NOTES: Record<string, SubtopicNote> = {
  "cts-oe-ecosystem": CT_SC_OE_ECOSYSTEM_NOTE,
  "cts-oe-food-chains": CT_SC_OE_FOOD_CHAINS_NOTE,
  "cts-oe-ozone": CT_SC_OE_OZONE_NOTE,
  "cts-oe-waste": CT_SC_OE_WASTE_NOTE,
};

export const CT_SC_OE_SLUGS = Object.keys(CT_SC_OE_NOTES);
