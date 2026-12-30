import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_SM_VIGRAHA_NOTE } from "./vigraha";
import { MPM_SM_AVYAYIBHAV_DVANDVA_NOTE } from "./avyayibhav-dvandva";
import { MPM_SM_TATPURUSH_NOTE } from "./tatpurush";
import { MPM_SM_BAHUVRIHI_NOTE } from "./bahuvrihi";

export { MPM_SM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/samas/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-sm-` here and `mpmsm-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_SM_NOTES: Record<string, SubtopicNote> = {
  "mpm-sm-vigraha": MPM_SM_VIGRAHA_NOTE,
  "mpm-sm-avyayibhav-dvandva": MPM_SM_AVYAYIBHAV_DVANDVA_NOTE,
  "mpm-sm-tatpurush": MPM_SM_TATPURUSH_NOTE,
  "mpm-sm-bahuvrihi": MPM_SM_BAHUVRIHI_NOTE,
};

export const MPM_SM_SLUGS = Object.keys(MPM_SM_NOTES);
