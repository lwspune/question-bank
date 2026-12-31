import type { SubtopicNote } from "@/app/notes/_types";
import { BITM_CN_MODULUS_NOTE } from "./modulus";
import { BITM_CN_ARGAND_NOTE } from "./argand";

export { BITM_CN_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-maths/complex-numbers/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bitm-cn-` here, `bitmcn-` on concepts.
 */
export const BITM_CN_NOTES: Record<string, SubtopicNote> = {
  "bitm-cn-modulus": BITM_CN_MODULUS_NOTE,
  "bitm-cn-argand": BITM_CN_ARGAND_NOTE,
};

export const BITM_CN_SLUGS = Object.keys(BITM_CN_NOTES);
