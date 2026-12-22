import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SS_GE_STUDY_NOTE } from "./study";
import { C2_SS_GE_SOLAR_NOTE } from "./solar";
import { C2_SS_GE_GLOBE_NOTE } from "./globe";
import { C2_SS_GE_ENVIRONMENT_NOTE } from "./environment";
import { C2_SS_GE_AIR_NOTE } from "./air";
import { C2_SS_GE_WATER_NOTE } from "./water";
import { C2_SS_GE_RESOURCES_NOTE } from "./resources";
import { C2_SS_GE_AGRICULTURE_NOTE } from "./agriculture";
import { C2_SS_GE_SETTLEMENT_NOTE } from "./settlement";

export { C2_SS_GE_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-social-studies/geography/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2x-ge-` here and `c2xge-` on concept slugs.
 *
 * 9 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SS_GE_NOTES: Record<string, SubtopicNote> = {
  "c2x-ge-study": C2_SS_GE_STUDY_NOTE,
  "c2x-ge-solar": C2_SS_GE_SOLAR_NOTE,
  "c2x-ge-globe": C2_SS_GE_GLOBE_NOTE,
  "c2x-ge-environment": C2_SS_GE_ENVIRONMENT_NOTE,
  "c2x-ge-air": C2_SS_GE_AIR_NOTE,
  "c2x-ge-water": C2_SS_GE_WATER_NOTE,
  "c2x-ge-resources": C2_SS_GE_RESOURCES_NOTE,
  "c2x-ge-agriculture": C2_SS_GE_AGRICULTURE_NOTE,
  "c2x-ge-settlement": C2_SS_GE_SETTLEMENT_NOTE,
};

export const C2_SS_GE_SLUGS = Object.keys(C2_SS_GE_NOTES);
