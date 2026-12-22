import type { SubtopicNote } from "@/app/notes/_types";
import { C2_EN_PL_ACQUISITION_NOTE } from "./acquisition";
import { C2_EN_PL_PRINCIPLES_NOTE } from "./principles";
import { C2_EN_PL_LISTENING_NOTE } from "./listening";
import { C2_EN_PL_GRAMMAR_NOTE } from "./grammar";
import { C2_EN_PL_DIFFICULTIES_NOTE } from "./difficulties";
import { C2_EN_PL_SKILLS_NOTE } from "./skills";
import { C2_EN_PL_EVALUATION_NOTE } from "./evaluation";
import { C2_EN_PL_MATERIALS_NOTE } from "./materials";
import { C2_EN_PL_REMEDIAL_NOTE } from "./remedial";

export { C2_EN_PL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-english/pedagogy-of-language-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2e-pl-` here and `c2epl-` on concept slugs.
 *
 * 9 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_EN_PL_NOTES: Record<string, SubtopicNote> = {
  "c2e-pl-acquisition": C2_EN_PL_ACQUISITION_NOTE,
  "c2e-pl-principles": C2_EN_PL_PRINCIPLES_NOTE,
  "c2e-pl-listening": C2_EN_PL_LISTENING_NOTE,
  "c2e-pl-grammar": C2_EN_PL_GRAMMAR_NOTE,
  "c2e-pl-difficulties": C2_EN_PL_DIFFICULTIES_NOTE,
  "c2e-pl-skills": C2_EN_PL_SKILLS_NOTE,
  "c2e-pl-evaluation": C2_EN_PL_EVALUATION_NOTE,
  "c2e-pl-materials": C2_EN_PL_MATERIALS_NOTE,
  "c2e-pl-remedial": C2_EN_PL_REMEDIAL_NOTE,
};

export const C2_EN_PL_SLUGS = Object.keys(C2_EN_PL_NOTES);
