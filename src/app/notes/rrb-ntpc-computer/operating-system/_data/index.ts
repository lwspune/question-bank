import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_COS_SOFTWARE_NOTE } from "./software";
import { RRB_COS_FUNCTIONS_NOTE } from "./functions";
import { RRB_COS_FILES_NOTE } from "./files";
import { RRB_COS_SHORTCUTS_NOTE } from "./shortcuts";

export { RRB_OPERATING_SYSTEM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-computer/operating-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-cos-` here and `rrbcos-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/operating-system.ts). Order matches `subtopicOrder`.
 */
export const RRB_OPERATING_SYSTEM_NOTES: Record<string, SubtopicNote> = {
  "rrb-cos-software": RRB_COS_SOFTWARE_NOTE,
  "rrb-cos-functions": RRB_COS_FUNCTIONS_NOTE,
  "rrb-cos-files": RRB_COS_FILES_NOTE,
  "rrb-cos-shortcuts": RRB_COS_SHORTCUTS_NOTE,
};

export const RRB_OPERATING_SYSTEM_SLUGS = Object.keys(RRB_OPERATING_SYSTEM_NOTES);
