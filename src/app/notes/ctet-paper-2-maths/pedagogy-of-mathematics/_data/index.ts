import type { SubtopicNote } from "@/app/notes/_types";
import { C2_MA_PM_NATURE_NOTE } from "./nature";
import { C2_MA_PM_CURRICULUM_NOTE } from "./curriculum";
import { C2_MA_PM_COMMUNITY_NOTE } from "./community";
import { C2_MA_PM_PROBLEMS_NOTE } from "./problems";
import { C2_MA_PM_EVALUATION_NOTE } from "./evaluation";
import { C2_MA_PM_REMEDIAL_NOTE } from "./remedial";

export { C2_MA_PM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-maths/pedagogy-of-mathematics/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2m-pm-` here and `c2mpm-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_MA_PM_NOTES: Record<string, SubtopicNote> = {
  "c2m-pm-nature": C2_MA_PM_NATURE_NOTE,
  "c2m-pm-curriculum": C2_MA_PM_CURRICULUM_NOTE,
  "c2m-pm-community": C2_MA_PM_COMMUNITY_NOTE,
  "c2m-pm-problems": C2_MA_PM_PROBLEMS_NOTE,
  "c2m-pm-evaluation": C2_MA_PM_EVALUATION_NOTE,
  "c2m-pm-remedial": C2_MA_PM_REMEDIAL_NOTE,
};

export const C2_MA_PM_SLUGS = Object.keys(C2_MA_PM_NOTES);
