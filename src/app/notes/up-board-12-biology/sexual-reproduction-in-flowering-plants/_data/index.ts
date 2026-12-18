import type { SubtopicNote } from "@/app/notes/_types";
import { UP_BI_SR_FLOWER_NOTE } from "./flower";
import { UP_BI_SR_STAMEN_NOTE } from "./stamen";
import { UP_BI_SR_PISTIL_NOTE } from "./pistil";
import { UP_BI_SR_POLLINATION_NOTE } from "./pollination";
import { UP_BI_SR_FERTILISATION_NOTE } from "./fertilisation";
import { UP_BI_SR_SEED_NOTE } from "./seed";
import { UP_BI_SR_APOMIXIS_NOTE } from "./apomixis";

export { UP_BI_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-biology/sexual-reproduction-in-flowering-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upb-sr-` here and `upbsr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_BI_SR_NOTES: Record<string, SubtopicNote> = {
  "upb-sr-flower": UP_BI_SR_FLOWER_NOTE,
  "upb-sr-stamen": UP_BI_SR_STAMEN_NOTE,
  "upb-sr-pistil": UP_BI_SR_PISTIL_NOTE,
  "upb-sr-pollination": UP_BI_SR_POLLINATION_NOTE,
  "upb-sr-fertilisation": UP_BI_SR_FERTILISATION_NOTE,
  "upb-sr-seed": UP_BI_SR_SEED_NOTE,
  "upb-sr-apomixis": UP_BI_SR_APOMIXIS_NOTE,
};

export const UP_BI_SR_SLUGS = Object.keys(UP_BI_SR_NOTES);
