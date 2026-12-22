import type { SubtopicNote } from "@/app/notes/_types";
import { BT_SC_OE_ECOSYSTEM_NOTE } from "./ecosystem";
import { BT_SC_OE_FOOD_NOTE } from "./food";
import { BT_SC_OE_OZONE_NOTE } from "./ozone";
import { BT_SC_OE_WASTE_NOTE } from "./waste";

export { BT_SC_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-10-science/our-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bts-oe-` here and `btsoe-` on concept slugs.
 *
 * 4 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BT_SC_OE_NOTES: Record<string, SubtopicNote> = {
  "bts-oe-ecosystem": BT_SC_OE_ECOSYSTEM_NOTE,
  "bts-oe-food": BT_SC_OE_FOOD_NOTE,
  "bts-oe-ozone": BT_SC_OE_OZONE_NOTE,
  "bts-oe-waste": BT_SC_OE_WASTE_NOTE,
};

export const BT_SC_OE_SLUGS = Object.keys(BT_SC_OE_NOTES);
