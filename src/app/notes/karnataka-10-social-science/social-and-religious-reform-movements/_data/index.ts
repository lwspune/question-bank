import type { SubtopicNote } from "@/app/notes/_types";
import { KT_SS_SR_SAMAJ_NOTE } from "./samaj";
import { KT_SS_SR_MISSION_NOTE } from "./mission";
import { KT_SS_SR_SATYASHODHAK_NOTE } from "./satyashodhak";

export { KT_SS_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-10-social-science/social-and-religious-reform-movements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ktx-sr-` here and `ktxsr-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KT_SS_SR_NOTES: Record<string, SubtopicNote> = {
  "ktx-sr-samaj": KT_SS_SR_SAMAJ_NOTE,
  "ktx-sr-mission": KT_SS_SR_MISSION_NOTE,
  "ktx-sr-satyashodhak": KT_SS_SR_SATYASHODHAK_NOTE,
};

export const KT_SS_SR_SLUGS = Object.keys(KT_SS_SR_NOTES);
