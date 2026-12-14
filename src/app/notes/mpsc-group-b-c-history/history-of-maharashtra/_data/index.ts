import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_MH_ASSOCIATIONS_NOTE } from "./associations";
import { MPSCG_MH_REVOLT_NOTE } from "./revolt";
import { MPSCG_MH_REFORMERS_NOTE } from "./reformers";
import { MPSCG_MH_WOMEN_NOTE } from "./women";
import { MPSCG_MH_SHAHU_NOTE } from "./shahu";
import { MPSCG_MH_PRESS_NOTE } from "./press";
import { MPSCG_MH_LABOUR_NOTE } from "./labour";
import { MPSCG_MH_FREEDOM_NOTE } from "./freedom";

export { MPSCG_HISTORY_OF_MAHARASHTRA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-history/history-of-maharashtra/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-mh-` here and `mpscgmh-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/history-of-maharashtra.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_HISTORY_OF_MAHARASHTRA_NOTES: Record<string, SubtopicNote> = {
  "mpscg-mh-associations": MPSCG_MH_ASSOCIATIONS_NOTE,
  "mpscg-mh-revolt": MPSCG_MH_REVOLT_NOTE,
  "mpscg-mh-reformers": MPSCG_MH_REFORMERS_NOTE,
  "mpscg-mh-women": MPSCG_MH_WOMEN_NOTE,
  "mpscg-mh-shahu": MPSCG_MH_SHAHU_NOTE,
  "mpscg-mh-press": MPSCG_MH_PRESS_NOTE,
  "mpscg-mh-labour": MPSCG_MH_LABOUR_NOTE,
  "mpscg-mh-freedom": MPSCG_MH_FREEDOM_NOTE,
};

export const MPSCG_HISTORY_OF_MAHARASHTRA_SLUGS = Object.keys(MPSCG_HISTORY_OF_MAHARASHTRA_NOTES);
