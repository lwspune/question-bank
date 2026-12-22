import type { SubtopicNote } from "@/app/notes/_types";
import { UGN_PD_SDGS_NOTE } from "./sdgs";
import { UGN_PD_INTERACTION_NOTE } from "./interaction";
import { UGN_PD_POLLUTION_NOTE } from "./pollution";
import { UGN_PD_RESOURCES_NOTE } from "./resources";
import { UGN_PD_HAZARDS_NOTE } from "./hazards";
import { UGN_PD_LAWS_NOTE } from "./laws";

export { UGN_PD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ugc-net-paper-1/people-development-and-environment/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ugn-pd-` here and `ugnpd-` on concept slugs.
 *
 * 6 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UGN_PD_NOTES: Record<string, SubtopicNote> = {
  "ugn-pd-sdgs": UGN_PD_SDGS_NOTE,
  "ugn-pd-interaction": UGN_PD_INTERACTION_NOTE,
  "ugn-pd-pollution": UGN_PD_POLLUTION_NOTE,
  "ugn-pd-resources": UGN_PD_RESOURCES_NOTE,
  "ugn-pd-hazards": UGN_PD_HAZARDS_NOTE,
  "ugn-pd-laws": UGN_PD_LAWS_NOTE,
};

export const UGN_PD_SLUGS = Object.keys(UGN_PD_NOTES);
