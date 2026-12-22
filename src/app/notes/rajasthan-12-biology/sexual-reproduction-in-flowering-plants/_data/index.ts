import type { SubtopicNote } from "@/app/notes/_types";
import { RJ_BI_SR_FLOWER_NOTE } from "./flower";
import { RJ_BI_SR_STAMEN_NOTE } from "./stamen";
import { RJ_BI_SR_PISTIL_NOTE } from "./pistil";
import { RJ_BI_SR_POLLINATION_NOTE } from "./pollination";
import { RJ_BI_SR_SEED_NOTE } from "./seed";

export { RJ_BI_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rajasthan-12-biology/sexual-reproduction-in-flowering-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rjb-sr-` here and `rjbsr-` on concept slugs.
 *
 * 5 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const RJ_BI_SR_NOTES: Record<string, SubtopicNote> = {
  "rjb-sr-flower": RJ_BI_SR_FLOWER_NOTE,
  "rjb-sr-stamen": RJ_BI_SR_STAMEN_NOTE,
  "rjb-sr-pistil": RJ_BI_SR_PISTIL_NOTE,
  "rjb-sr-pollination": RJ_BI_SR_POLLINATION_NOTE,
  "rjb-sr-seed": RJ_BI_SR_SEED_NOTE,
};

export const RJ_BI_SR_SLUGS = Object.keys(RJ_BI_SR_NOTES);
