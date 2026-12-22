import type { SubtopicNote } from "@/app/notes/_types";
import { MP_BI_SR_STAMEN_NOTE } from "./stamen";
import { MP_BI_SR_PISTIL_NOTE } from "./pistil";
import { MP_BI_SR_POLLINATION_NOTE } from "./pollination";
import { MP_BI_SR_FERTILISATION_NOTE } from "./fertilisation";
import { MP_BI_SR_SEED_NOTE } from "./seed";
import { MP_BI_SR_APOMIXIS_NOTE } from "./apomixis";

export { MP_BI_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mp-12-biology/sexual-reproduction-in-flowering-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpb-sr-` here and `mpbsr-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const MP_BI_SR_NOTES: Record<string, SubtopicNote> = {
  "mpb-sr-stamen": MP_BI_SR_STAMEN_NOTE,
  "mpb-sr-pistil": MP_BI_SR_PISTIL_NOTE,
  "mpb-sr-pollination": MP_BI_SR_POLLINATION_NOTE,
  "mpb-sr-fertilisation": MP_BI_SR_FERTILISATION_NOTE,
  "mpb-sr-seed": MP_BI_SR_SEED_NOTE,
  "mpb-sr-apomixis": MP_BI_SR_APOMIXIS_NOTE,
};

export const MP_BI_SR_SLUGS = Object.keys(MP_BI_SR_NOTES);
