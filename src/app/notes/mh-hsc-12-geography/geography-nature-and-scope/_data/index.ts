import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_GE_NS_BRANCHES_NOTE } from "./branches";
import { HSC_GE_NS_NATURE_NOTE } from "./nature";
import { HSC_GE_NS_SCOPE_NOTE } from "./scope";
import { HSC_GE_NS_TRENDS_NOTE } from "./trends";

export { HSC_GE_NS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-geography/geography-nature-and-scope/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscg-ns-` here and `hscgns-` on concept slugs.
 *
 * 4 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_GE_NS_NOTES: Record<string, SubtopicNote> = {
  "hscg-ns-branches": HSC_GE_NS_BRANCHES_NOTE,
  "hscg-ns-nature": HSC_GE_NS_NATURE_NOTE,
  "hscg-ns-scope": HSC_GE_NS_SCOPE_NOTE,
  "hscg-ns-trends": HSC_GE_NS_TRENDS_NOTE,
};

export const HSC_GE_NS_SLUGS = Object.keys(HSC_GE_NS_NOTES);
