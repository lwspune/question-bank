import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_WO_UN_NOTE } from "./un";
import { KT_SS_WO_AGENCIES_NOTE } from "./agencies";
import { KT_SS_WO_REGIONAL_NOTE } from "./regional";

export { KT_SS_WO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/world-organisations/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-wo-` here and `ktxwo-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_WO_NOTES: Record<string, SubtopicNote> = {
  "ktx-wo-un": KT_SS_WO_UN_NOTE,
  "ktx-wo-agencies": KT_SS_WO_AGENCIES_NOTE,
  "ktx-wo-regional": KT_SS_WO_REGIONAL_NOTE,
};

export const KT_SS_WO_SLUGS = Object.keys(KT_SS_WO_NOTES);
