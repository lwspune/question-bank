import type { SubtopicNote } from "@/app/notes/_types";
import { CET_BI_CC_HYDRA_NOTE } from "./hydra";
import { CET_BI_CC_PLANARIA_NOTE } from "./planaria";
import { CET_BI_CC_NEURAL_TISSUE_NOTE } from "./neural-tissue";
import { CET_BI_CC_SYNAPSE_NOTE } from "./synapse";
import { CET_BI_CC_TRANSMISSION_NOTE } from "./transmission";
import { CET_BI_CC_HUMAN_NERVOUS_NOTE } from "./human-nervous";
import { CET_BI_CC_SENSORY_NOTE } from "./sensory";
import { CET_BI_CC_DISORDERS_NOTE } from "./disorders";
import { CET_BI_CC_ENDOCRINE_NOTE } from "./endocrine";

export { CET_BI_CC_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mht-cet-biology/control-and-coordination/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `cetb-cc-` here and `cetbcc-` on concept slugs.
 *
 * 9 pages, one per DB subtopic (kept as they are, in book order).
 * Order matches `subtopicOrder`.
 */
export const CET_BI_CC_NOTES: Record<string, SubtopicNote> = {
  "cetb-cc-hydra": CET_BI_CC_HYDRA_NOTE,
  "cetb-cc-planaria": CET_BI_CC_PLANARIA_NOTE,
  "cetb-cc-neural-tissue": CET_BI_CC_NEURAL_TISSUE_NOTE,
  "cetb-cc-synapse": CET_BI_CC_SYNAPSE_NOTE,
  "cetb-cc-transmission": CET_BI_CC_TRANSMISSION_NOTE,
  "cetb-cc-human-nervous": CET_BI_CC_HUMAN_NERVOUS_NOTE,
  "cetb-cc-sensory": CET_BI_CC_SENSORY_NOTE,
  "cetb-cc-disorders": CET_BI_CC_DISORDERS_NOTE,
  "cetb-cc-endocrine": CET_BI_CC_ENDOCRINE_NOTE,
};

export const CET_BI_CC_SLUGS = Object.keys(CET_BI_CC_NOTES);
