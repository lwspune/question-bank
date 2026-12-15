import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Language, Reading and Interpretation (28 q, 2015-2026), three /notes pages: main idea
 * and inference; statements, tone and poems; text, image and design problems. The mixed "Text and
 * image" subtopic is split by id: passages to page 1, poems and word puzzles to page 2. Every key
 * read against its passage 2026-12-16: all agree with IIT Bombay's final key (3 grace rows keep
 * their notices and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Language",
  chapter: "Reading and Interpretation",
  order: ["Main Idea and Inference", "Statements, Tone and Poems", "Text, Image and Design Problems"],
  bySubtopic: {
    "Main Idea and Inference": [
      "Main idea",
      "Reading a passage",
      "Reading and Interpretation",
      "Passage comprehension",
      "Text and inference",
    ],
    "Statements, Tone and Poems": ["Relating statements", "Statements and inferences", "Quotations", "Poetry and tone"],
    "Text, Image and Design Problems": ["Text and image", "Sentence ordering", "Design problem analysis", "Product usability"],
  },
  byPrefix: {
    "Main Idea and Inference": ["b98ffd4b", "f9f5cea7", "12ac335e", "fa319e0d", "2da941d9"],
    "Statements, Tone and Poems": ["40d74281", "5845124a", "c1a0e47a", "ed1ee952"],
  },
  expected: {
    "Main Idea and Inference": 12,
    "Statements, Tone and Poems": 9,
    "Text, Image and Design Problems": 7,
  },
  total: 28,
};
export default plan;
