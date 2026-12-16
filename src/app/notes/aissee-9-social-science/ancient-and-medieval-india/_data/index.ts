import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_AM_ANCIENT_NOTE } from "./ancient";
import { AIS9_AM_MEDIEVAL_NOTE } from "./medieval";

export { AIS9_SSANCIENT_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/ancient-and-medieval-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-am-` here and `ais9am-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/ancient-and-medieval-india.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSANCIENT_NOTES: Record<string, SubtopicNote> = {
  "ais9-am-ancient": AIS9_AM_ANCIENT_NOTE,
  "ais9-am-medieval": AIS9_AM_MEDIEVAL_NOTE,
};

export const AIS9_SSANCIENT_SLUGS = Object.keys(AIS9_SSANCIENT_NOTES);
