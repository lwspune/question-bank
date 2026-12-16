import type { SubtopicNote } from "@/app/notes/_types";
import { CTET_IE_DIVERSE_NOTE } from "./diverse";
import { CTET_IE_DIFFICULTIES_NOTE } from "./difficulties";
import { CTET_IE_TALENTED_NOTE } from "./talented";

export { CTET_IE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-cdp/inclusive-education/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ctet-ie-` here and `ctetie-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are), in the CTET syllabus order.
 * Serves CTET Paper I and Paper II (alsoExams). Order matches `subtopicOrder`.
 */
export const CTET_IE_NOTES: Record<string, SubtopicNote> = {
  "ctet-ie-diverse": CTET_IE_DIVERSE_NOTE,
  "ctet-ie-difficulties": CTET_IE_DIFFICULTIES_NOTE,
  "ctet-ie-talented": CTET_IE_TALENTED_NOTE,
};

export const CTET_IE_SLUGS = Object.keys(CTET_IE_NOTES);
