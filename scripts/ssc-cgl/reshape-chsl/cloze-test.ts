/**
 * Reshape plan: SSC CHSL Tier I English "Cloze Test" (50 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 50 rows (2026-12-22, notes wave). Six small subtopics become three pages, taught in the
 * order a strong student settles a blank: first the grammar of the slot (the five preposition rows,
 * the one verb-form row, and the three rows a part of speech or number settles), then the word that
 * partners its neighbours, then the passage's meaning and tone. One row is flawed as printed (it
 * carries a Note): 90d5a0f5.
 */
import type { ReshapePlan } from "../reshape";

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Cloze Test",
  order: ["Grammar of the Blank", "Word Partners and the Precise Word", "Reading the Passage's Meaning"],
  byPrefix: {
    "Grammar of the Blank": [
      "0a111584", "0a4c8cb3", "ac9505c4", "dc59119d", "e9d0173a", "9ebc6214", "d4d144de", "404cb2d6", "59ffae0b",
    ],
    "Word Partners and the Precise Word": [
      "0e3127b6", "1e581b3c", "312d8496", "42e12bba", "482af3e4", "503bf87f", "5e9c3bca", "78621790", "83d7207b", "9724997a",
      "97946920", "b3d17b2a", "b4d4afa2", "ccb0c731", "d765a907", "f310817c", "fdca5f67", "ff205bf6", "85807c18", "a7e59646",
      "ec0764b7",
    ],
    "Reading the Passage's Meaning": [
      "0cfd9ab6", "0f163c3e", "1a61e5db", "244d2415", "3ef190c8", "5a934dfd", "87b33a79", "8b272e03", "8b527bb1", "91c76989",
      "b0a75e8a", "cb5d84c1", "d55bf03f", "250d498d", "6023d27d", "2c4a9c55", "3431c677", "67df2887", "7912dc39", "90d5a0f5",
    ],
  },
  expected: { "Grammar of the Blank": 9, "Word Partners and the Precise Word": 21, "Reading the Passage's Meaning": 20 },
  total: 50,
};

export default plan;
