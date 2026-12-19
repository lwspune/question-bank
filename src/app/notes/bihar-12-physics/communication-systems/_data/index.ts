import type { SubtopicNote } from "@/app/notes/_types";
import { BH_PH_CS_ELEMENTS_NOTE } from "./elements";
import { BH_PH_CS_PROPAGATION_NOTE } from "./propagation";
import { BH_PH_CS_MODULATION_NOTE } from "./modulation";

export { BH_PH_CS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-physics/communication-systems/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhp-cs-` here and `bhpcs-` on concept slugs.
 *
 * 3 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_PH_CS_NOTES: Record<string, SubtopicNote> = {
  "bhp-cs-elements": BH_PH_CS_ELEMENTS_NOTE,
  "bhp-cs-propagation": BH_PH_CS_PROPAGATION_NOTE,
  "bhp-cs-modulation": BH_PH_CS_MODULATION_NOTE,
};

export const BH_PH_CS_SLUGS = Object.keys(BH_PH_CS_NOTES);
