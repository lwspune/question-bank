import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_RD_RESOURCES_NOTE } from "./resources";
import { AIS9_RD_LAND_NOTE } from "./land";
import { AIS9_RD_FORESTS_NOTE } from "./forests";
import { AIS9_RD_MINERALS_NOTE } from "./minerals";
import { AIS9_RD_FARMING_NOTE } from "./farming";
import { AIS9_RD_INDUSTRY_NOTE } from "./industry";

export { AIS9_SSRESOURCES_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/resources-and-development/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-rd-` here and `ais9rd-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/resources-and-development.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSRESOURCES_NOTES: Record<string, SubtopicNote> = {
  "ais9-rd-resources": AIS9_RD_RESOURCES_NOTE,
  "ais9-rd-land": AIS9_RD_LAND_NOTE,
  "ais9-rd-forests": AIS9_RD_FORESTS_NOTE,
  "ais9-rd-minerals": AIS9_RD_MINERALS_NOTE,
  "ais9-rd-farming": AIS9_RD_FARMING_NOTE,
  "ais9-rd-industry": AIS9_RD_INDUSTRY_NOTE,
};

export const AIS9_SSRESOURCES_SLUGS = Object.keys(AIS9_SSRESOURCES_NOTES);
