import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_IC_MAKING_NOTE } from "./making";
import { MPSCG_IC_SOURCES_NOTE } from "./sources";
import { MPSCG_IC_PREAMBLE_NOTE } from "./preamble";
import { MPSCG_IC_UNION_NOTE } from "./union";
import { MPSCG_IC_EQUALITY_NOTE } from "./equality";
import { MPSCG_IC_LIBERTY_NOTE } from "./liberty";
import { MPSCG_IC_DIRECTIVES_NOTE } from "./directives";
import { MPSCG_IC_DUTIES_NOTE } from "./duties";
import { MPSCG_IC_PARLIAMENT_NOTE } from "./parliament";
import { MPSCG_IC_GOVERNOR_NOTE } from "./governor";
import { MPSCG_IC_CHIEF_MINISTER_NOTE } from "./chief-minister";
import { MPSCG_IC_LEGISLATURE_NOTE } from "./legislature";
import { MPSCG_IC_COURTS_NOTE } from "./courts";
import { MPSCG_IC_BODIES_NOTE } from "./bodies";
import { MPSCG_IC_AMENDMENTS_NOTE } from "./amendments";

export { MPSCG_INDIAN_CONSTITUTION_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-polity/indian-constitution/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-ic-` here and `mpscgic-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/indian-constitution.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_INDIAN_CONSTITUTION_NOTES: Record<string, SubtopicNote> = {
  "mpscg-ic-making": MPSCG_IC_MAKING_NOTE,
  "mpscg-ic-sources": MPSCG_IC_SOURCES_NOTE,
  "mpscg-ic-preamble": MPSCG_IC_PREAMBLE_NOTE,
  "mpscg-ic-union": MPSCG_IC_UNION_NOTE,
  "mpscg-ic-equality": MPSCG_IC_EQUALITY_NOTE,
  "mpscg-ic-liberty": MPSCG_IC_LIBERTY_NOTE,
  "mpscg-ic-directives": MPSCG_IC_DIRECTIVES_NOTE,
  "mpscg-ic-duties": MPSCG_IC_DUTIES_NOTE,
  "mpscg-ic-parliament": MPSCG_IC_PARLIAMENT_NOTE,
  "mpscg-ic-governor": MPSCG_IC_GOVERNOR_NOTE,
  "mpscg-ic-chief-minister": MPSCG_IC_CHIEF_MINISTER_NOTE,
  "mpscg-ic-legislature": MPSCG_IC_LEGISLATURE_NOTE,
  "mpscg-ic-courts": MPSCG_IC_COURTS_NOTE,
  "mpscg-ic-bodies": MPSCG_IC_BODIES_NOTE,
  "mpscg-ic-amendments": MPSCG_IC_AMENDMENTS_NOTE,
};

export const MPSCG_INDIAN_CONSTITUTION_SLUGS = Object.keys(MPSCG_INDIAN_CONSTITUTION_NOTES);
