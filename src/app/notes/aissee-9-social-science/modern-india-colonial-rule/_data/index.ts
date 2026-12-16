import type { SubtopicNote } from "@/app/notes/_types";
import { AIS9_MC_COMPANY_NOTE } from "./company";
import { AIS9_MC_REVOLT_NOTE } from "./revolt";
import { AIS9_MC_CULTURE_NOTE } from "./culture";

export { AIS9_SSCOLONIAL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/aissee-9-social-science/modern-india-colonial-rule/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ais9-mc-` here and `ais9mc-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/milschool/notes/plans/aissee-9/modern-india-colonial-rule.ts). Order matches `subtopicOrder`.
 */
export const AIS9_SSCOLONIAL_NOTES: Record<string, SubtopicNote> = {
  "ais9-mc-company": AIS9_MC_COMPANY_NOTE,
  "ais9-mc-revolt": AIS9_MC_REVOLT_NOTE,
  "ais9-mc-culture": AIS9_MC_CULTURE_NOTE,
};

export const AIS9_SSCOLONIAL_SLUGS = Object.keys(AIS9_SSCOLONIAL_NOTES);
