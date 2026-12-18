import type { SubtopicNote } from "@/app/notes/_types";
import { UP_CH_PB_GROUP15_NOTE } from "./group15";
import { UP_CH_PB_DINITROGEN_NOTE } from "./dinitrogen";
import { UP_CH_PB_AMMONIA_NOTE } from "./ammonia";
import { UP_CH_PB_NITRIC_NOTE } from "./nitric";
import { UP_CH_PB_GROUP16_NOTE } from "./group16";
import { UP_CH_PB_OZONE_NOTE } from "./ozone";
import { UP_CH_PB_SULPHUR_NOTE } from "./sulphur";
import { UP_CH_PB_SO2_NOTE } from "./so2";
import { UP_CH_PB_SULPHURIC_NOTE } from "./sulphuric";
import { UP_CH_PB_GROUP17_NOTE } from "./group17";
import { UP_CH_PB_CHLORINE_NOTE } from "./chlorine";
import { UP_CH_PB_HCL_NOTE } from "./hcl";
import { UP_CH_PB_INTERHALOGEN_NOTE } from "./interhalogen";
import { UP_CH_PB_GROUP18_NOTE } from "./group18";

export { UP_CH_PB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/up-board-12-chemistry/the-p-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `upc-pb-` here and `upcpb-` on concept slugs.
 *
 * 14 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const UP_CH_PB_NOTES: Record<string, SubtopicNote> = {
  "upc-pb-group15": UP_CH_PB_GROUP15_NOTE,
  "upc-pb-dinitrogen": UP_CH_PB_DINITROGEN_NOTE,
  "upc-pb-ammonia": UP_CH_PB_AMMONIA_NOTE,
  "upc-pb-nitric": UP_CH_PB_NITRIC_NOTE,
  "upc-pb-group16": UP_CH_PB_GROUP16_NOTE,
  "upc-pb-ozone": UP_CH_PB_OZONE_NOTE,
  "upc-pb-sulphur": UP_CH_PB_SULPHUR_NOTE,
  "upc-pb-so2": UP_CH_PB_SO2_NOTE,
  "upc-pb-sulphuric": UP_CH_PB_SULPHURIC_NOTE,
  "upc-pb-group17": UP_CH_PB_GROUP17_NOTE,
  "upc-pb-chlorine": UP_CH_PB_CHLORINE_NOTE,
  "upc-pb-hcl": UP_CH_PB_HCL_NOTE,
  "upc-pb-interhalogen": UP_CH_PB_INTERHALOGEN_NOTE,
  "upc-pb-group18": UP_CH_PB_GROUP18_NOTE,
};

export const UP_CH_PB_SLUGS = Object.keys(UP_CH_PB_NOTES);
