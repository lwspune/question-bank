import type { SubtopicNote } from "@/app/notes/_types";
import { CB_BI_SR_FLOWER_NOTE } from "./flower";
import { CB_BI_SR_STAMEN_NOTE } from "./stamen";
import { CB_BI_SR_PISTIL_NOTE } from "./pistil";
import { CB_BI_SR_POLLINATION_NOTE } from "./pollination";
import { CB_BI_SR_FERTILISATION_NOTE } from "./fertilisation";
import { CB_BI_SR_SEED_NOTE } from "./seed";
import { CB_BI_SR_APOMIXIS_NOTE } from "./apomixis";

export { CB_BI_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cbse-12-biology/sexual-reproduction-in-flowering-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cbb-sr-` here and `cbbsr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CB_BI_SR_NOTES: Record<string, SubtopicNote> = {
  "cbb-sr-flower": CB_BI_SR_FLOWER_NOTE,
  "cbb-sr-stamen": CB_BI_SR_STAMEN_NOTE,
  "cbb-sr-pistil": CB_BI_SR_PISTIL_NOTE,
  "cbb-sr-pollination": CB_BI_SR_POLLINATION_NOTE,
  "cbb-sr-fertilisation": CB_BI_SR_FERTILISATION_NOTE,
  "cbb-sr-seed": CB_BI_SR_SEED_NOTE,
  "cbb-sr-apomixis": CB_BI_SR_APOMIXIS_NOTE,
};

export const CB_BI_SR_SLUGS = Object.keys(CB_BI_SR_NOTES);
