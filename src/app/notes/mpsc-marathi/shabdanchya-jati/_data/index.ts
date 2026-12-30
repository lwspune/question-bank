import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_SJ_VIKARI_AVIKARI_NOTE } from "./vikari-avikari";
import { MPM_SJ_NAAM_NOTE } from "./naam";
import { MPM_SJ_SARVANAM_NOTE } from "./sarvanam";
import { MPM_SJ_VISHESHAN_NOTE } from "./visheshan";
import { MPM_SJ_KRIYAPAD_NOTE } from "./kriyapad";
import { MPM_SJ_KRIYAVISHESHAN_NOTE } from "./kriyavisheshan";
import { MPM_SJ_SHABDAYOGI_NOTE } from "./shabdayogi";
import { MPM_SJ_UBHAYANVAYI_NOTE } from "./ubhayanvayi";
import { MPM_SJ_KEVALPRAYOGI_NOTE } from "./kevalprayogi";

export { MPM_SJ_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/shabdanchya-jati/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-sj-` here and `mpmsj-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_SJ_NOTES: Record<string, SubtopicNote> = {
  "mpm-sj-vikari-avikari": MPM_SJ_VIKARI_AVIKARI_NOTE,
  "mpm-sj-naam": MPM_SJ_NAAM_NOTE,
  "mpm-sj-sarvanam": MPM_SJ_SARVANAM_NOTE,
  "mpm-sj-visheshan": MPM_SJ_VISHESHAN_NOTE,
  "mpm-sj-kriyapad": MPM_SJ_KRIYAPAD_NOTE,
  "mpm-sj-kriyavisheshan": MPM_SJ_KRIYAVISHESHAN_NOTE,
  "mpm-sj-shabdayogi": MPM_SJ_SHABDAYOGI_NOTE,
  "mpm-sj-ubhayanvayi": MPM_SJ_UBHAYANVAYI_NOTE,
  "mpm-sj-kevalprayogi": MPM_SJ_KEVALPRAYOGI_NOTE,
};

export const MPM_SJ_SLUGS = Object.keys(MPM_SJ_NOTES);
