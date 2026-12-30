import type { SubtopicNote } from "@/app/notes/_types";
import { MPM_SD_SIDDHA_SADHIT_NOTE } from "./siddha-sadhit";
import { MPM_SD_TATSAM_TADBHAV_NOTE } from "./tatsam-tadbhav";
import { MPM_SD_DESHI_PARBHASHIYA_NOTE } from "./deshi-parbhashiya";
import { MPM_SD_UPSARG_NOTE } from "./upsarg";
import { MPM_SD_PRATYAY_NOTE } from "./pratyay";
import { MPM_SD_ABHYAST_NOTE } from "./abhyast";

export { MPM_SD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-marathi/shabdasiddhi/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `mpm-sd-` here and `mpmsd-` on concept slugs.
 *
 * Topics are the shared list in scripts/mpsc/notes/marathi-topics.json. Order matches `subtopicOrder`.
 */
export const MPM_SD_NOTES: Record<string, SubtopicNote> = {
  "mpm-sd-siddha-sadhit": MPM_SD_SIDDHA_SADHIT_NOTE,
  "mpm-sd-tatsam-tadbhav": MPM_SD_TATSAM_TADBHAV_NOTE,
  "mpm-sd-deshi-parbhashiya": MPM_SD_DESHI_PARBHASHIYA_NOTE,
  "mpm-sd-upsarg": MPM_SD_UPSARG_NOTE,
  "mpm-sd-pratyay": MPM_SD_PRATYAY_NOTE,
  "mpm-sd-abhyast": MPM_SD_ABHYAST_NOTE,
};

export const MPM_SD_SLUGS = Object.keys(MPM_SD_NOTES);
