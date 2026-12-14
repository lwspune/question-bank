import type { SubtopicNote } from "@/app/notes/_types";
import { HSC_BI_CC_PLANARIA_NOTE } from "./planaria";
import { HSC_BI_CC_NEURAL_TISSUE_NOTE } from "./neural-tissue";
import { HSC_BI_CC_SYNAPSE_NOTE } from "./synapse";
import { HSC_BI_CC_TRANSMISSION_NOTE } from "./transmission";
import { HSC_BI_CC_HUMAN_NERVOUS_NOTE } from "./human-nervous";
import { HSC_BI_CC_SENSORY_NOTE } from "./sensory";
import { HSC_BI_CC_DISORDERS_NOTE } from "./disorders";
import { HSC_BI_CC_ENDOCRINE_NOTE } from "./endocrine";

export { HSC_BI_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mh-hsc-12-biology/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `hscb-cc-` here and `hscbcc-` on concept slugs.
 *
 * 8 pages, one per textbook section (the DB subtopics kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const HSC_BI_CC_NOTES: Record<string, SubtopicNote> = {
  "hscb-cc-planaria": HSC_BI_CC_PLANARIA_NOTE,
  "hscb-cc-neural-tissue": HSC_BI_CC_NEURAL_TISSUE_NOTE,
  "hscb-cc-synapse": HSC_BI_CC_SYNAPSE_NOTE,
  "hscb-cc-transmission": HSC_BI_CC_TRANSMISSION_NOTE,
  "hscb-cc-human-nervous": HSC_BI_CC_HUMAN_NERVOUS_NOTE,
  "hscb-cc-sensory": HSC_BI_CC_SENSORY_NOTE,
  "hscb-cc-disorders": HSC_BI_CC_DISORDERS_NOTE,
  "hscb-cc-endocrine": HSC_BI_CC_ENDOCRINE_NOTE,
};

export const HSC_BI_CC_SLUGS = Object.keys(HSC_BI_CC_NOTES);
