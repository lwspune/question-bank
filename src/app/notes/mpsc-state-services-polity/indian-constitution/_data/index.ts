import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCS_IC_ASSEMBLY_NOTE } from "./assembly";
import { MPSCS_IC_SOURCES_NOTE } from "./sources";
import { MPSCS_IC_FEDERAL_NOTE } from "./federal";
import { MPSCS_IC_RIGHTS_NOTE } from "./rights";
import { MPSCS_IC_DIRECTIVES_NOTE } from "./directives";
import { MPSCS_IC_EMERGENCY_NOTE } from "./emergency";
import { MPSCS_IC_AMENDMENTS_NOTE } from "./amendments";

export { MPSCS_INDIAN_CONSTITUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-state-services-polity/indian-constitution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscs-ic-` here and `mpscsic-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/ssp/indian-constitution.ts). Order matches `subtopicOrder`.
 */
export const MPSCS_INDIAN_CONSTITUTION_NOTES: Record<string, SubtopicNote> = {
  "mpscs-ic-assembly": MPSCS_IC_ASSEMBLY_NOTE,
  "mpscs-ic-sources": MPSCS_IC_SOURCES_NOTE,
  "mpscs-ic-federal": MPSCS_IC_FEDERAL_NOTE,
  "mpscs-ic-rights": MPSCS_IC_RIGHTS_NOTE,
  "mpscs-ic-directives": MPSCS_IC_DIRECTIVES_NOTE,
  "mpscs-ic-emergency": MPSCS_IC_EMERGENCY_NOTE,
  "mpscs-ic-amendments": MPSCS_IC_AMENDMENTS_NOTE,
};

export const MPSCS_INDIAN_CONSTITUTION_SLUGS = Object.keys(MPSCS_INDIAN_CONSTITUTION_NOTES);
