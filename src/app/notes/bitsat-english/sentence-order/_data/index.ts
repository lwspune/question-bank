import type { SubtopicNote } from "@/app/notes/_types";
import { BITE_SO_PARTS_NOTE } from "./parts";
import { BITE_SO_SENTENCES_NOTE } from "./sentences";

export { BITE_SO_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/bitsat-english/sentence-order/[subtopicSlug].
 * Keys are also subtopic_slug in question_concept_tags, globally unique: `bite-so-` here, `biteso-` on concepts.
 */
export const BITE_SO_NOTES: Record<string, SubtopicNote> = {
  "bite-so-parts": BITE_SO_PARTS_NOTE,
  "bite-so-sentences": BITE_SO_SENTENCES_NOTE,
};

export const BITE_SO_SLUGS = Object.keys(BITE_SO_NOTES);
