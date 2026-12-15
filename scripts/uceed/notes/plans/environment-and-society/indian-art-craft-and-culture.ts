import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Environment and Society, Indian Art, Craft and Culture (27 q, 2015-2026), three /notes
 * pages: painting, sculpture and heritage; crafts and textiles; music, dance, literature and
 * thought. Every key read against its stem and figure 2026-12-15: all agree.
 */
const plan: ReshapePlan = {
  subject: "Environment and Society",
  chapter: "Indian Art, Craft and Culture",
  order: ["Painting, Sculpture and Heritage", "Crafts and Textiles", "Music, Dance, Literature and Thought"],
  bySubtopic: {
    "Painting, Sculpture and Heritage": ["Painting traditions", "Cities and heritage", "Artists and artworks"],
    "Crafts and Textiles": ["Textiles and crafts", "Metal crafts", "Writing materials"],
    "Music, Dance, Literature and Thought": [
      "Indian aesthetics",
      "Literature",
      "Musical instruments",
      "Philosophy and religion",
      "Indian writers in English",
      "Rasa and aesthetics",
      "Mythology",
      "Dance forms",
      "Music and musicians",
    ],
  },
  expected: {
    "Painting, Sculpture and Heritage": 9,
    "Crafts and Textiles": 9,
    "Music, Dance, Literature and Thought": 9,
  },
  total: 27,
};
export default plan;
