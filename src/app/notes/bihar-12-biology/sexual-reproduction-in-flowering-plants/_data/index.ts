import type { SubtopicNote } from "@/app/notes/_types";
import { BH_BI_SR_FLOWER_NOTE } from "./flower";
import { BH_BI_SR_STAMEN_NOTE } from "./stamen";
import { BH_BI_SR_PISTIL_NOTE } from "./pistil";
import { BH_BI_SR_POLLINATION_NOTE } from "./pollination";
import { BH_BI_SR_FERTILISATION_NOTE } from "./fertilisation";
import { BH_BI_SR_SEED_NOTE } from "./seed";
import { BH_BI_SR_APOMIXIS_NOTE } from "./apomixis";

export { BH_BI_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-biology/sexual-reproduction-in-flowering-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhb-sr-` here and `bhbsr-` on concept slugs.
 *
 * 7 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_BI_SR_NOTES: Record<string, SubtopicNote> = {
  "bhb-sr-flower": BH_BI_SR_FLOWER_NOTE,
  "bhb-sr-stamen": BH_BI_SR_STAMEN_NOTE,
  "bhb-sr-pistil": BH_BI_SR_PISTIL_NOTE,
  "bhb-sr-pollination": BH_BI_SR_POLLINATION_NOTE,
  "bhb-sr-fertilisation": BH_BI_SR_FERTILISATION_NOTE,
  "bhb-sr-seed": BH_BI_SR_SEED_NOTE,
  "bhb-sr-apomixis": BH_BI_SR_APOMIXIS_NOTE,
};

export const BH_BI_SR_SLUGS = Object.keys(BH_BI_SR_NOTES);
