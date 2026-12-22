import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SC_OE_FOOD_NOTE } from "./food";
import { KT_SC_OE_OZONE_NOTE } from "./ozone";
import { KT_SC_OE_WASTE_NOTE } from "./waste";

export { KT_SC_OE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-science/our-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kts-oe-` here and `ktsoe-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SC_OE_NOTES: Record<string, SubtopicNote> = {
  "kts-oe-food": KT_SC_OE_FOOD_NOTE,
  "kts-oe-ozone": KT_SC_OE_OZONE_NOTE,
  "kts-oe-waste": KT_SC_OE_WASTE_NOTE,
};

export const KT_SC_OE_SLUGS = Object.keys(KT_SC_OE_NOTES);
