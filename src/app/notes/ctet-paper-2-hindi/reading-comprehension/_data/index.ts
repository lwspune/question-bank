import type { SubtopicNote } from "@/app/notes/_types";
import { C2_HI_RC_GADYANSH_NOTE } from "./gadyansh";
import { C2_HI_RC_KAVITA_NOTE } from "./kavita";
import { C2_HI_RC_VYAKARAN_NOTE } from "./vyakaran";

export { C2_HI_RC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/ctet-paper-2-hindi/reading-comprehension/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `c2h-rc-` here and `c2hrc-` on concept slugs.
 *
 * 3 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const C2_HI_RC_NOTES: Record<string, SubtopicNote> = {
  "c2h-rc-gadyansh": C2_HI_RC_GADYANSH_NOTE,
  "c2h-rc-kavita": C2_HI_RC_KAVITA_NOTE,
  "c2h-rc-vyakaran": C2_HI_RC_VYAKARAN_NOTE,
};

export const C2_HI_RC_SLUGS = Object.keys(C2_HI_RC_NOTES);
