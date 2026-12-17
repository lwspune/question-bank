import type { SubtopicNote } from "@/app/notes/_types";
import { SSC_PS_CD_GLOBAL_NOTE } from "./global";
import { SSC_PS_CD_COMMUNALISM_NOTE } from "./communalism";
import { SSC_PS_CD_TERRORISM_NOTE } from "./terrorism";
import { SSC_PS_CD_NAXALISM_NOTE } from "./naxalism";
import { SSC_PS_CD_CORRUPTION_NOTE } from "./corruption";
import { SSC_PS_CD_DEEPENING_NOTE } from "./deepening";

export { SSC_PS_CD_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-ssc-10-political-science/challenges-faced-by-indian-democracy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `ssp-cd-` here and `sspcd-` on concept slugs.
 *
 * 6 pages, one per textbook section, in book order.
 * Order matches `subtopicOrder`.
 */
export const SSC_PS_CD_NOTES: Record<string, SubtopicNote> = {
  "ssp-cd-global": SSC_PS_CD_GLOBAL_NOTE,
  "ssp-cd-communalism": SSC_PS_CD_COMMUNALISM_NOTE,
  "ssp-cd-terrorism": SSC_PS_CD_TERRORISM_NOTE,
  "ssp-cd-naxalism": SSC_PS_CD_NAXALISM_NOTE,
  "ssp-cd-corruption": SSC_PS_CD_CORRUPTION_NOTE,
  "ssp-cd-deepening": SSC_PS_CD_DEEPENING_NOTE,
};

export const SSC_PS_CD_SLUGS = Object.keys(SSC_PS_CD_NOTES);
