import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SS_PS_NATURE_NOTE } from "./nature";
import { C2_SS_PS_CLASSROOM_NOTE } from "./classroom";
import { C2_SS_PS_CRITICAL_NOTE } from "./critical";
import { C2_SS_PS_ENQUIRY_NOTE } from "./enquiry";
import { C2_SS_PS_PROBLEMS_NOTE } from "./problems";
import { C2_SS_PS_SOURCES_NOTE } from "./sources";
import { C2_SS_PS_PROJECTS_NOTE } from "./projects";
import { C2_SS_PS_EVALUATION_NOTE } from "./evaluation";

export { C2_SS_PS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-social-studies/pedagogy-of-social-studies/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2x-ps-` here and `c2xps-` on concept slugs.
 *
 * 8 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SS_PS_NOTES: Record<string, SubtopicNote> = {
  "c2x-ps-nature": C2_SS_PS_NATURE_NOTE,
  "c2x-ps-classroom": C2_SS_PS_CLASSROOM_NOTE,
  "c2x-ps-critical": C2_SS_PS_CRITICAL_NOTE,
  "c2x-ps-enquiry": C2_SS_PS_ENQUIRY_NOTE,
  "c2x-ps-problems": C2_SS_PS_PROBLEMS_NOTE,
  "c2x-ps-sources": C2_SS_PS_SOURCES_NOTE,
  "c2x-ps-projects": C2_SS_PS_PROJECTS_NOTE,
  "c2x-ps-evaluation": C2_SS_PS_EVALUATION_NOTE,
};

export const C2_SS_PS_SLUGS = Object.keys(C2_SS_PS_NOTES);
