import type { SubtopicNote } from "@/app/notes/_types";
import { CTET_CD_DEVELOPMENT_NOTE } from "./development";
import { CTET_CD_PRINCIPLES_NOTE } from "./principles";
import { CTET_CD_HEREDITY_NOTE } from "./heredity";
import { CTET_CD_SOCIALIZATION_NOTE } from "./socialization";
import { CTET_CD_THEORISTS_NOTE } from "./theorists";
import { CTET_CD_PROGRESSIVE_NOTE } from "./progressive";
import { CTET_CD_INTELLIGENCE_NOTE } from "./intelligence";
import { CTET_CD_LANGUAGE_NOTE } from "./language";
import { CTET_CD_GENDER_NOTE } from "./gender";
import { CTET_CD_DIFFERENCES_NOTE } from "./differences";
import { CTET_CD_ASSESSMENT_NOTE } from "./assessment";
import { CTET_CD_QUESTIONING_NOTE } from "./questioning";

export { CTET_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-cdp/child-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctet-cd-` here and `ctetcd-` on concept slugs.
 *
 * 12 pages, one per DB subtopic (kept as they are), in the CTET syllabus order.
 * Serves CTET Paper I and Paper II (alsoExams). Order matches `subtopicOrder`.
 */
export const CTET_CD_NOTES: Record<string, SubtopicNote> = {
  "ctet-cd-development": CTET_CD_DEVELOPMENT_NOTE,
  "ctet-cd-principles": CTET_CD_PRINCIPLES_NOTE,
  "ctet-cd-heredity": CTET_CD_HEREDITY_NOTE,
  "ctet-cd-socialization": CTET_CD_SOCIALIZATION_NOTE,
  "ctet-cd-theorists": CTET_CD_THEORISTS_NOTE,
  "ctet-cd-progressive": CTET_CD_PROGRESSIVE_NOTE,
  "ctet-cd-intelligence": CTET_CD_INTELLIGENCE_NOTE,
  "ctet-cd-language": CTET_CD_LANGUAGE_NOTE,
  "ctet-cd-gender": CTET_CD_GENDER_NOTE,
  "ctet-cd-differences": CTET_CD_DIFFERENCES_NOTE,
  "ctet-cd-assessment": CTET_CD_ASSESSMENT_NOTE,
  "ctet-cd-questioning": CTET_CD_QUESTIONING_NOTE,
};

export const CTET_CD_SLUGS = Object.keys(CTET_CD_NOTES);
