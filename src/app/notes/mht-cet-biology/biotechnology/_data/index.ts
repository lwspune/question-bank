import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_BI_BASICS_NOTE } from "./basics";
import { CET_BI_BI_PRINCIPLES_NOTE } from "./principles";
import { CET_BI_BI_METHODOLOGY_NOTE } from "./methodology";
import { CET_BI_BI_APPLICATIONS_NOTE } from "./applications";
import { CET_BI_BI_BIOETHICS_NOTE } from "./bioethics";
import { CET_BI_BI_ENVIRONMENT_NOTE } from "./environment";
import { CET_BI_BI_BIOPATENT_NOTE } from "./biopatent";

export { CET_BI_BI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/biotechnology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-bi-` here and `cetbbi-` on concept slugs.
 *
 * 7 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_BI_NOTES: Record<string, SubtopicNote> = {
  "cetb-bi-basics": CET_BI_BI_BASICS_NOTE,
  "cetb-bi-principles": CET_BI_BI_PRINCIPLES_NOTE,
  "cetb-bi-methodology": CET_BI_BI_METHODOLOGY_NOTE,
  "cetb-bi-applications": CET_BI_BI_APPLICATIONS_NOTE,
  "cetb-bi-bioethics": CET_BI_BI_BIOETHICS_NOTE,
  "cetb-bi-environment": CET_BI_BI_ENVIRONMENT_NOTE,
  "cetb-bi-biopatent": CET_BI_BI_BIOPATENT_NOTE,
};

export const CET_BI_BI_SLUGS = Object.keys(CET_BI_BI_NOTES);
