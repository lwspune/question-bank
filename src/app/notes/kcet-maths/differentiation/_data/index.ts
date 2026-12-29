import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_DF_RULES_NOTE } from "./rules";
import { KCM_DF_METHODS_NOTE } from "./methods";
import { KCM_DF_SUBSTITUTION_NOTE } from "./substitution";

export { KCM_DF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/differentiation/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-df-` here and `kcmdf-` on concept slugs.
 *
 * 3 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_DF_NOTES: Record<string, SubtopicNote> = {
  "kcm-df-rules": KCM_DF_RULES_NOTE,
  "kcm-df-methods": KCM_DF_METHODS_NOTE,
  "kcm-df-substitution": KCM_DF_SUBSTITUTION_NOTE,
};

export const KCM_DF_SLUGS = Object.keys(KCM_DF_NOTES);
