import type { SubtopicNote } from "@/app/notes/_types";
import { CTET_LP_THINKING_NOTE } from "./thinking";
import { CTET_LP_PROCESSES_NOTE } from "./processes";
import { CTET_LP_PROBLEM_NOTE } from "./problem";
import { CTET_LP_ERRORS_NOTE } from "./errors";
import { CTET_LP_EMOTIONS_NOTE } from "./emotions";
import { CTET_LP_MOTIVATION_NOTE } from "./motivation";
import { CTET_LP_FACTORS_NOTE } from "./factors";

export { CTET_LP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-cdp/learning-and-pedagogy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctet-lp-` here and `ctetlp-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are), in the CTET syllabus order.
 * Serves CTET Paper I and Paper II (alsoExams). Order matches `subtopicOrder`.
 */
export const CTET_LP_NOTES: Record<string, SubtopicNote> = {
  "ctet-lp-thinking": CTET_LP_THINKING_NOTE,
  "ctet-lp-processes": CTET_LP_PROCESSES_NOTE,
  "ctet-lp-problem": CTET_LP_PROBLEM_NOTE,
  "ctet-lp-errors": CTET_LP_ERRORS_NOTE,
  "ctet-lp-emotions": CTET_LP_EMOTIONS_NOTE,
  "ctet-lp-motivation": CTET_LP_MOTIVATION_NOTE,
  "ctet-lp-factors": CTET_LP_FACTORS_NOTE,
};

export const CTET_LP_SLUGS = Object.keys(CTET_LP_NOTES);
