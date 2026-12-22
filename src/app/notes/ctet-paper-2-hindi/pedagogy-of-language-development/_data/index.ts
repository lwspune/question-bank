import type { SubtopicNote } from "@/app/notes/_types";
import { C2_HI_PL_PRINCIPLES_NOTE } from "./principles";
import { C2_HI_PL_ACQUISITION_NOTE } from "./acquisition";
import { C2_HI_PL_SKILLS_NOTE } from "./skills";
import { C2_HI_PL_LISTENING_NOTE } from "./listening";
import { C2_HI_PL_GRAMMAR_NOTE } from "./grammar";
import { C2_HI_PL_MATERIALS_NOTE } from "./materials";
import { C2_HI_PL_EVALUATION_NOTE } from "./evaluation";
import { C2_HI_PL_REMEDIAL_NOTE } from "./remedial";
import { C2_HI_PL_ERRORS_NOTE } from "./errors";

export { C2_HI_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-hindi/pedagogy-of-language-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2h-pl-` here and `c2hpl-` on concept slugs.
 *
 * 9 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_HI_PL_NOTES: Record<string, SubtopicNote> = {
  "c2h-pl-principles": C2_HI_PL_PRINCIPLES_NOTE,
  "c2h-pl-acquisition": C2_HI_PL_ACQUISITION_NOTE,
  "c2h-pl-skills": C2_HI_PL_SKILLS_NOTE,
  "c2h-pl-listening": C2_HI_PL_LISTENING_NOTE,
  "c2h-pl-grammar": C2_HI_PL_GRAMMAR_NOTE,
  "c2h-pl-materials": C2_HI_PL_MATERIALS_NOTE,
  "c2h-pl-evaluation": C2_HI_PL_EVALUATION_NOTE,
  "c2h-pl-remedial": C2_HI_PL_REMEDIAL_NOTE,
  "c2h-pl-errors": C2_HI_PL_ERRORS_NOTE,
};

export const C2_HI_PL_SLUGS = Object.keys(C2_HI_PL_NOTES);
