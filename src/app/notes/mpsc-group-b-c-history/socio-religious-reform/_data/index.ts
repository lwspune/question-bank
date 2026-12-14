import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_SR_BENGAL_NOTE } from "./bengal";
import { MPSCG_SR_MAHARASHTRA_NOTE } from "./maharashtra";
import { MPSCG_SR_PRARTHANA_NOTE } from "./prarthana";
import { MPSCG_SR_PHULE_NOTE } from "./phule";
import { MPSCG_SR_WOMEN_NOTE } from "./women";

export { MPSCG_SOCIO_RELIGIOUS_REFORM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-history/socio-religious-reform/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-sr-` here and `mpscgsr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/socio-religious-reform.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_SOCIO_RELIGIOUS_REFORM_NOTES: Record<string, SubtopicNote> = {
  "mpscg-sr-bengal": MPSCG_SR_BENGAL_NOTE,
  "mpscg-sr-maharashtra": MPSCG_SR_MAHARASHTRA_NOTE,
  "mpscg-sr-prarthana": MPSCG_SR_PRARTHANA_NOTE,
  "mpscg-sr-phule": MPSCG_SR_PHULE_NOTE,
  "mpscg-sr-women": MPSCG_SR_WOMEN_NOTE,
};

export const MPSCG_SOCIO_RELIGIOUS_REFORM_SLUGS = Object.keys(MPSCG_SOCIO_RELIGIOUS_REFORM_NOTES);
