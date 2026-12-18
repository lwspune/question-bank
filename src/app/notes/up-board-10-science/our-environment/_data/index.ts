import type { SubtopicNote } from "@/app/notes/_types";
import { UT_SC_OE_ECOSYSTEM_NOTE } from "./ecosystem";
import { UT_SC_OE_FOOD_CHAINS_NOTE } from "./food-chains";
import { UT_SC_OE_OZONE_NOTE } from "./ozone";
import { UT_SC_OE_WASTE_NOTE } from "./waste";

export { UT_SC_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-10-science/our-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `uts-oe-` here and `utsoe-` on concept slugs.
 *
 * 4 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UT_SC_OE_NOTES: Record<string, SubtopicNote> = {
  "uts-oe-ecosystem": UT_SC_OE_ECOSYSTEM_NOTE,
  "uts-oe-food-chains": UT_SC_OE_FOOD_CHAINS_NOTE,
  "uts-oe-ozone": UT_SC_OE_OZONE_NOTE,
  "uts-oe-waste": UT_SC_OE_WASTE_NOTE,
};

export const UT_SC_OE_SLUGS = Object.keys(UT_SC_OE_NOTES);
