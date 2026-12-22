import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SS_HI_SOURCES_NOTE } from "./sources";
import { C2_SS_HI_EARLIEST_NOTE } from "./earliest";
import { C2_SS_HI_STATES_NOTE } from "./states";
import { C2_SS_HI_DISTANT_NOTE } from "./distant";
import { C2_SS_HI_KINGDOMS_NOTE } from "./kingdoms";
import { C2_SS_HI_SULTANS_NOTE } from "./sultans";
import { C2_SS_HI_ARCHITECTURE_NOTE } from "./architecture";
import { C2_SS_HI_MUGHALS_NOTE } from "./mughals";
import { C2_SS_HI_CULTURES_NOTE } from "./cultures";
import { C2_SS_HI_COMPANY_NOTE } from "./company";
import { C2_SS_HI_RURAL_NOTE } from "./rural";
import { C2_SS_HI_TRIBAL_NOTE } from "./tribal";
import { C2_SS_HI_REFORM_NOTE } from "./reform";
import { C2_SS_HI_NATIONAL_NOTE } from "./national";
import { C2_SS_HI_INDEPENDENCE_NOTE } from "./independence";

export { C2_SS_HI_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-social-studies/history/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2x-hi-` here and `c2xhi-` on concept slugs.
 *
 * 15 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SS_HI_NOTES: Record<string, SubtopicNote> = {
  "c2x-hi-sources": C2_SS_HI_SOURCES_NOTE,
  "c2x-hi-earliest": C2_SS_HI_EARLIEST_NOTE,
  "c2x-hi-states": C2_SS_HI_STATES_NOTE,
  "c2x-hi-distant": C2_SS_HI_DISTANT_NOTE,
  "c2x-hi-kingdoms": C2_SS_HI_KINGDOMS_NOTE,
  "c2x-hi-sultans": C2_SS_HI_SULTANS_NOTE,
  "c2x-hi-architecture": C2_SS_HI_ARCHITECTURE_NOTE,
  "c2x-hi-mughals": C2_SS_HI_MUGHALS_NOTE,
  "c2x-hi-cultures": C2_SS_HI_CULTURES_NOTE,
  "c2x-hi-company": C2_SS_HI_COMPANY_NOTE,
  "c2x-hi-rural": C2_SS_HI_RURAL_NOTE,
  "c2x-hi-tribal": C2_SS_HI_TRIBAL_NOTE,
  "c2x-hi-reform": C2_SS_HI_REFORM_NOTE,
  "c2x-hi-national": C2_SS_HI_NATIONAL_NOTE,
  "c2x-hi-independence": C2_SS_HI_INDEPENDENCE_NOTE,
};

export const C2_SS_HI_SLUGS = Object.keys(C2_SS_HI_NOTES);
