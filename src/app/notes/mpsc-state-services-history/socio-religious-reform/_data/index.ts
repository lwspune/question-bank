import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_SR_BENGAL_NOTE } from "./bengal";
import { MPSCS_SR_BOMBAY_NOTE } from "./bombay";
import { MPSCS_SR_PHULE_NOTE } from "./phule";

export { MPSCS_SOCIO_RELIGIOUS_REFORM_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-history/socio-religious-reform/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-sr-` here and `mpscssr-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/socio-religious-reform.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_SOCIO_RELIGIOUS_REFORM_NOTES: Record<string, SubtopicNote> = {
  "mpscs-sr-bengal": MPSCS_SR_BENGAL_NOTE,
  "mpscs-sr-bombay": MPSCS_SR_BOMBAY_NOTE,
  "mpscs-sr-phule": MPSCS_SR_PHULE_NOTE,
};

export const MPSCS_SOCIO_RELIGIOUS_REFORM_SLUGS = Object.keys(MPSCS_SOCIO_RELIGIOUS_REFORM_NOTES);
