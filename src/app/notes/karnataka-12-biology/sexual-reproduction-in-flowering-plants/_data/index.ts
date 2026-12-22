import type { SubtopicNote } from "@/app/notes/_types";
import { KA_BI_SR_STAMEN_NOTE } from "./stamen";
import { KA_BI_SR_PISTIL_NOTE } from "./pistil";
import { KA_BI_SR_POLLINATION_NOTE } from "./pollination";
import { KA_BI_SR_FERTILISATION_NOTE } from "./fertilisation";
import { KA_BI_SR_SEED_NOTE } from "./seed";
import { KA_BI_SR_APOMIXIS_NOTE } from "./apomixis";

export { KA_BI_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/karnataka-12-biology/sexual-reproduction-in-flowering-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `kab-sr-` here and `kabsr-` on concept slugs.
 *
 * 6 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const KA_BI_SR_NOTES: Record<string, SubtopicNote> = {
  "kab-sr-stamen": KA_BI_SR_STAMEN_NOTE,
  "kab-sr-pistil": KA_BI_SR_PISTIL_NOTE,
  "kab-sr-pollination": KA_BI_SR_POLLINATION_NOTE,
  "kab-sr-fertilisation": KA_BI_SR_FERTILISATION_NOTE,
  "kab-sr-seed": KA_BI_SR_SEED_NOTE,
  "kab-sr-apomixis": KA_BI_SR_APOMIXIS_NOTE,
};

export const KA_BI_SR_SLUGS = Object.keys(KA_BI_SR_NOTES);
