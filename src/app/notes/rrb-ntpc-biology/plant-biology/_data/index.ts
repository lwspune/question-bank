import type { SubtopicNote } from "@/app/notes/_types";
import { RRB_BPB_PHOTO_NOTE } from "./photo";
import { RRB_BPB_FORM_NOTE } from "./form";

export { RRB_PLANT_BIOLOGY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/rrb-ntpc-biology/plant-biology/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `rrb-bpb-` here and `rrbbpb-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/rrb-ntpc/reshape/plant-biology.ts). Order matches `subtopicOrder`.
 */
export const RRB_PLANT_BIOLOGY_NOTES: Record<string, SubtopicNote> = {
  "rrb-bpb-photo": RRB_BPB_PHOTO_NOTE,
  "rrb-bpb-form": RRB_BPB_FORM_NOTE,
};

export const RRB_PLANT_BIOLOGY_SLUGS = Object.keys(RRB_PLANT_BIOLOGY_NOTES);
