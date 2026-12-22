import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_TC_LAND_NOTE } from "./land";
import { KT_SS_TC_AIRWATER_NOTE } from "./airwater";
import { KT_SS_TC_COMMUNICATION_NOTE } from "./communication";

export { KT_SS_TC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/india-transport-and-communication/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-tc-` here and `ktxtc-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_TC_NOTES: Record<string, SubtopicNote> = {
  "ktx-tc-land": KT_SS_TC_LAND_NOTE,
  "ktx-tc-airwater": KT_SS_TC_AIRWATER_NOTE,
  "ktx-tc-communication": KT_SS_TC_COMMUNICATION_NOTE,
};

export const KT_SS_TC_SLUGS = Object.keys(KT_SS_TC_NOTES);
