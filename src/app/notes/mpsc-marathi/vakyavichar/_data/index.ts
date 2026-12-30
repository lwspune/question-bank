import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_VK_ARTHAVARUN_NOTE } from "./arthavarun";
import { MPM_VK_KEVAL_NOTE } from "./keval";
import { MPM_VK_SANYUKTA_NOTE } from "./sanyukta";
import { MPM_VK_MISHRA_NOTE } from "./mishra";
import { MPM_VK_RUPANTAR_NOTE } from "./rupantar";
import { MPM_VK_UDDESHYA_NOTE } from "./uddeshya";
import { MPM_VK_VIDHEYA_NOTE } from "./vidheya";

export { MPM_VK_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/vakyavichar/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-vk-` here and `mpmvk-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_VK_NOTES: Record<string, SubtopicNote> = {
  "mpm-vk-arthavarun": MPM_VK_ARTHAVARUN_NOTE,
  "mpm-vk-keval": MPM_VK_KEVAL_NOTE,
  "mpm-vk-sanyukta": MPM_VK_SANYUKTA_NOTE,
  "mpm-vk-mishra": MPM_VK_MISHRA_NOTE,
  "mpm-vk-rupantar": MPM_VK_RUPANTAR_NOTE,
  "mpm-vk-uddeshya": MPM_VK_UDDESHYA_NOTE,
  "mpm-vk-vidheya": MPM_VK_VIDHEYA_NOTE,
};

export const MPM_VK_SLUGS = Object.keys(MPM_VK_NOTES);
