import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_COS_SOFTWARE_NOTE } from "./software";
import { RRU_COS_FUNCTIONS_NOTE } from "./functions";
import { RRU_COS_POWER_NOTE } from "./power";
import { RRU_COS_FILES_NOTE } from "./files";
import { RRU_COS_SHORTCUTS_NOTE } from "./shortcuts";

export { RRU_OPERATING_SYSTEM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-computer/operating-system/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-cos-` here and `rrucos-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/operating-system.ts). Order matches `subtopicOrder`.
 */
export const RRU_OPERATING_SYSTEM_NOTES: Record<string, SubtopicNote> = {
  "rru-cos-software": RRU_COS_SOFTWARE_NOTE,
  "rru-cos-functions": RRU_COS_FUNCTIONS_NOTE,
  "rru-cos-power": RRU_COS_POWER_NOTE,
  "rru-cos-files": RRU_COS_FILES_NOTE,
  "rru-cos-shortcuts": RRU_COS_SHORTCUTS_NOTE,
};

export const RRU_OPERATING_SYSTEM_SLUGS = Object.keys(RRU_OPERATING_SYSTEM_NOTES);
