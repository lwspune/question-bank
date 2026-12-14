import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_PI_REPUBLIC_NOTE } from "./republic";
import { MPSCG_PI_POLITICS_NOTE } from "./politics";
import { MPSCG_PI_SOCIETY_NOTE } from "./society";

export { MPSCG_POST_INDEPENDENCE_INDIA_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-history/post-independence-india/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-pi-` here and `mpscgpi-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/post-independence-india.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_POST_INDEPENDENCE_INDIA_NOTES: Record<string, SubtopicNote> = {
  "mpscg-pi-republic": MPSCG_PI_REPUBLIC_NOTE,
  "mpscg-pi-politics": MPSCG_PI_POLITICS_NOTE,
  "mpscg-pi-society": MPSCG_PI_SOCIETY_NOTE,
};

export const MPSCG_POST_INDEPENDENCE_INDIA_SLUGS = Object.keys(MPSCG_POST_INDEPENDENCE_INDIA_NOTES);
