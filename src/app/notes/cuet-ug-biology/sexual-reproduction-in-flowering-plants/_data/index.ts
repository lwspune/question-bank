import type { SubtopicNote } from "@/app/notes/_types";
import { CUET_BI_SR_GAMETOPHYTES_NOTE } from "./gametophytes";
import { CUET_BI_SR_FERTILISATION_NOTE } from "./fertilisation";
import { CUET_BI_SR_SEED_NOTE } from "./seed";

export { CUET_BI_SR_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/cuet-ug-biology/sexual-reproduction-in-flowering-plants/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cuetb-sr-` here and `cuetbsr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/cuet/notes/plans/biology/sexual-reproduction-in-flowering-plants.ts). Order matches `subtopicOrder`.
 */
export const CUET_BI_SR_NOTES: Record<string, SubtopicNote> = {
  "cuetb-sr-gametophytes": CUET_BI_SR_GAMETOPHYTES_NOTE,
  "cuetb-sr-fertilisation": CUET_BI_SR_FERTILISATION_NOTE,
  "cuetb-sr-seed": CUET_BI_SR_SEED_NOTE,
};

export const CUET_BI_SR_SLUGS = Object.keys(CUET_BI_SR_NOTES);
