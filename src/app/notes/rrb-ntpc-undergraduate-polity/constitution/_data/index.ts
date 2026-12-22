import type { SubtopicNote } from "@/app/notes/_types";
import { RRU_PCO_MAKING_NOTE } from "./making";
import { RRU_PCO_SCHEDULES_NOTE } from "./schedules";
import { RRU_PCO_CITIZENSHIP_NOTE } from "./citizenship";
import { RRU_PCO_FEDERAL_NOTE } from "./federal";
import { RRU_PCO_PROCEDURE_NOTE } from "./procedure";
import { RRU_PCO_AMENDMENTS_NOTE } from "./amendments";
import { RRU_PCO_EMERGENCY_NOTE } from "./emergency";

export { RRU_CONSTITUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-undergraduate-polity/constitution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `rru-pco-` here and `rrupco-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape-ug/constitution.ts). Order matches `subtopicOrder`.
 */
export const RRU_CONSTITUTION_NOTES: Record<string, SubtopicNote> = {
  "rru-pco-making": RRU_PCO_MAKING_NOTE,
  "rru-pco-schedules": RRU_PCO_SCHEDULES_NOTE,
  "rru-pco-citizenship": RRU_PCO_CITIZENSHIP_NOTE,
  "rru-pco-federal": RRU_PCO_FEDERAL_NOTE,
  "rru-pco-procedure": RRU_PCO_PROCEDURE_NOTE,
  "rru-pco-amendments": RRU_PCO_AMENDMENTS_NOTE,
  "rru-pco-emergency": RRU_PCO_EMERGENCY_NOTE,
};

export const RRU_CONSTITUTION_SLUGS = Object.keys(RRU_CONSTITUTION_NOTES);
