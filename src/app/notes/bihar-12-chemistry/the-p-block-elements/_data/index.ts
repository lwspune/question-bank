import type { SubtopicNote } from "@/app/notes/_types";
import { BH_CH_PB_GROUP15_NOTE } from "./group15";
import { BH_CH_PB_DINITROGEN_NOTE } from "./dinitrogen";
import { BH_CH_PB_AMMONIA_NOTE } from "./ammonia";
import { BH_CH_PB_NOXIDES_NOTE } from "./noxides";
import { BH_CH_PB_NITRIC_NOTE } from "./nitric";
import { BH_CH_PB_PHOSPHORUS_NOTE } from "./phosphorus";
import { BH_CH_PB_PACIDS_NOTE } from "./pacids";
import { BH_CH_PB_GROUP16_NOTE } from "./group16";
import { BH_CH_PB_DIOXYGEN_NOTE } from "./dioxygen";
import { BH_CH_PB_OZONE_NOTE } from "./ozone";
import { BH_CH_PB_SULPHUR_NOTE } from "./sulphur";
import { BH_CH_PB_SO2_NOTE } from "./so2";
import { BH_CH_PB_SULPHURIC_NOTE } from "./sulphuric";
import { BH_CH_PB_GROUP17_NOTE } from "./group17";
import { BH_CH_PB_CHLORINE_NOTE } from "./chlorine";
import { BH_CH_PB_XACIDS_NOTE } from "./xacids";
import { BH_CH_PB_INTERHALOGEN_NOTE } from "./interhalogen";
import { BH_CH_PB_GROUP18_NOTE } from "./group18";

export { BH_CH_PB_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bihar-12-chemistry/the-p-block-elements/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `bhc-pb-` here and `bhcpb-` on concept slugs.
 *
 * 18 pages, one per NCERT section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const BH_CH_PB_NOTES: Record<string, SubtopicNote> = {
  "bhc-pb-group15": BH_CH_PB_GROUP15_NOTE,
  "bhc-pb-dinitrogen": BH_CH_PB_DINITROGEN_NOTE,
  "bhc-pb-ammonia": BH_CH_PB_AMMONIA_NOTE,
  "bhc-pb-noxides": BH_CH_PB_NOXIDES_NOTE,
  "bhc-pb-nitric": BH_CH_PB_NITRIC_NOTE,
  "bhc-pb-phosphorus": BH_CH_PB_PHOSPHORUS_NOTE,
  "bhc-pb-pacids": BH_CH_PB_PACIDS_NOTE,
  "bhc-pb-group16": BH_CH_PB_GROUP16_NOTE,
  "bhc-pb-dioxygen": BH_CH_PB_DIOXYGEN_NOTE,
  "bhc-pb-ozone": BH_CH_PB_OZONE_NOTE,
  "bhc-pb-sulphur": BH_CH_PB_SULPHUR_NOTE,
  "bhc-pb-so2": BH_CH_PB_SO2_NOTE,
  "bhc-pb-sulphuric": BH_CH_PB_SULPHURIC_NOTE,
  "bhc-pb-group17": BH_CH_PB_GROUP17_NOTE,
  "bhc-pb-chlorine": BH_CH_PB_CHLORINE_NOTE,
  "bhc-pb-xacids": BH_CH_PB_XACIDS_NOTE,
  "bhc-pb-interhalogen": BH_CH_PB_INTERHALOGEN_NOTE,
  "bhc-pb-group18": BH_CH_PB_GROUP18_NOTE,
};

export const BH_CH_PB_SLUGS = Object.keys(BH_CH_PB_NOTES);
