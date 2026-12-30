import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_SL_SHUDDHA_SHABD_NOTE } from "./shuddha-shabd";
import { MPM_SL_VIRAMCHINHE_NOTE } from "./viramchinhe";

export { MPM_SL_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/shuddhalekhan-viramchinhe/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-sl-` here and `mpmsl-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_SL_NOTES: Record<string, SubtopicNote> = {
  "mpm-sl-shuddha-shabd": MPM_SL_SHUDDHA_SHABD_NOTE,
  "mpm-sl-viramchinhe": MPM_SL_VIRAMCHINHE_NOTE,
};

export const MPM_SL_SLUGS = Object.keys(MPM_SL_NOTES);
