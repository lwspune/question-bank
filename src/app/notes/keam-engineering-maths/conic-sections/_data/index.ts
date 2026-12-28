import type { SubtopicNote } from "@/app/notes/_types";
import { KEM_CS_CIRCLE_NOTE } from "./circle";
import { KEM_CS_LINES_NOTE } from "./lines";
import { KEM_CS_PARABOLA_NOTE } from "./parabola";
import { KEM_CS_PARABOLA_EQUATION_NOTE } from "./parabola-equation";
import { KEM_CS_ELLIPSE_NOTE } from "./ellipse";
import { KEM_CS_ELLIPSE_EQUATION_NOTE } from "./ellipse-equation";
import { KEM_CS_HYPERBOLA_NOTE } from "./hyperbola";

export { KEM_CS_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/keam-engineering-maths/conic-sections/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS, hence `kem-cs-` here and `kemcs-` on concept slugs.
 *
 * 7 pages, cut by reading every question (scripts/keam/retax.ts).
 * Order matches `subtopicOrder`.
 */
export const KEM_CS_NOTES: Record<string, SubtopicNote> = {
  "kem-cs-circle": KEM_CS_CIRCLE_NOTE,
  "kem-cs-lines": KEM_CS_LINES_NOTE,
  "kem-cs-parabola": KEM_CS_PARABOLA_NOTE,
  "kem-cs-parabola-equation": KEM_CS_PARABOLA_EQUATION_NOTE,
  "kem-cs-ellipse": KEM_CS_ELLIPSE_NOTE,
  "kem-cs-ellipse-equation": KEM_CS_ELLIPSE_EQUATION_NOTE,
  "kem-cs-hyperbola": KEM_CS_HYPERBOLA_NOTE,
};

export const KEM_CS_SLUGS = Object.keys(KEM_CS_NOTES);
