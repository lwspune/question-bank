import type { SubtopicNote } from "@/app/notes/_types";
import { KCM_RF_RELATIONS_NOTE } from "./relations";
import { KCM_RF_DOMAIN_NOTE } from "./domain";
import { KCM_RF_VALUES_NOTE } from "./values";
import { KCM_RF_COMPOSITION_NOTE } from "./composition";

export { KCM_RF_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/kcet-maths/relations-and-functions/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kcm-rf-` here and `kcmrf-` on concept slugs.
 *
 * 4 pages, cut by reading every question (scripts/kcet/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KCM_RF_NOTES: Record<string, SubtopicNote> = {
  "kcm-rf-relations": KCM_RF_RELATIONS_NOTE,
  "kcm-rf-domain": KCM_RF_DOMAIN_NOTE,
  "kcm-rf-values": KCM_RF_VALUES_NOTE,
  "kcm-rf-composition": KCM_RF_COMPOSITION_NOTE,
};

export const KCM_RF_SLUGS = Object.keys(KCM_RF_NOTES);
