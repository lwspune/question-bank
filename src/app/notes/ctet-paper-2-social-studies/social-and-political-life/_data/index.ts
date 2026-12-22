import type { SubtopicNote } from "@/app/notes/_types";
import { C2_SS_SP_DIVERSITY_NOTE } from "./diversity";
import { C2_SS_SP_GOVERNMENT_NOTE } from "./government";
import { C2_SS_SP_DEMOCRACY_NOTE } from "./democracy";
import { C2_SS_SP_LOCAL_NOTE } from "./local";
import { C2_SS_SP_STATE_NOTE } from "./state";
import { C2_SS_SP_GENDER_NOTE } from "./gender";
import { C2_SS_SP_LIVING_NOTE } from "./living";
import { C2_SS_SP_CONSTITUTION_NOTE } from "./constitution";
import { C2_SS_SP_JUDICIARY_NOTE } from "./judiciary";
import { C2_SS_SP_MARGINALISED_NOTE } from "./marginalised";

export { C2_SS_SP_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-social-studies/social-and-political-life/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2x-sp-` here and `c2xsp-` on concept slugs.
 *
 * 10 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_SS_SP_NOTES: Record<string, SubtopicNote> = {
  "c2x-sp-diversity": C2_SS_SP_DIVERSITY_NOTE,
  "c2x-sp-government": C2_SS_SP_GOVERNMENT_NOTE,
  "c2x-sp-democracy": C2_SS_SP_DEMOCRACY_NOTE,
  "c2x-sp-local": C2_SS_SP_LOCAL_NOTE,
  "c2x-sp-state": C2_SS_SP_STATE_NOTE,
  "c2x-sp-gender": C2_SS_SP_GENDER_NOTE,
  "c2x-sp-living": C2_SS_SP_LIVING_NOTE,
  "c2x-sp-constitution": C2_SS_SP_CONSTITUTION_NOTE,
  "c2x-sp-judiciary": C2_SS_SP_JUDICIARY_NOTE,
  "c2x-sp-marginalised": C2_SS_SP_MARGINALISED_NOTE,
};

export const C2_SS_SP_SLUGS = Object.keys(C2_SS_SP_NOTES);
