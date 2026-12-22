/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Alphabet and Number Tests" (52 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 52 stems and solutions (2026-12-22) and solved every key by hand: every key agrees and no
 * row opens with a Note. The ingest filed the rows under three subtopics that mix methods: "Digit
 * Operations" (32) holds both the five three-digit numbers questions and the change-each-digit
 * questions, and "Arranging Letters and Digits" (13) holds digit sorting plus questions about a
 * printed row of letters, numbers and symbols, which also fill "Letter Position and Alphabet Test"
 * (7; none of them is about alphabet positions). Cut here by method: rank five three-digit numbers
 * and read their digits; change each digit by a rule; sort a number's digits; and read a mixed row
 * of letters, numbers and symbols (drop one kind, or count by neighbours). No PRIVATE row is known
 * (the dump's 52 rows equal the manifest's count); if the dry run names one, file it by its old
 * subtopic: Digit Operations to the first two pages by its stem (five numbers or a digit rule),
 * Arranging Letters and Digits to Arranging Digits in Order unless its stem is a printed row, and
 * Letter Position and Alphabet Test to the last page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  numbers: "Five Three-Digit Numbers",
  digits: "Digit Operations",
  arranging: "Arranging Digits in Order",
  rows: "Letter, Number and Symbol Rows",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Alphabet and Number Tests",
  order: [T.numbers, T.digits, T.arranging, T.rows],
  byPrefix: {
    [T.numbers]: [
      "094b712c", "3a89d2b7", "3b9f530c", "4ee638db", "51f0eb49", "5b4b9ff2", "689fcc2a", "779ebfda",
      "acad9404", "ba79b963", "ddd55ae2", "e7f3aa54", "6f21410c", "b3408237", "49d87bee",
    ],
    [T.digits]: [
      "0fa882f2", "1b420317", "2f3d011b", "b6c2060c", "e2e4edad", "3c5a87b4", "ed25e20f", "e0f6552c",
      "17b2a6a8", "207884ef", "3eba9de1", "59fa6471", "64b5dae9", "53e6654f", "6207035e", "833eb6ca",
    ],
    [T.arranging]: [
      "26663f6d", "283a6b91", "502aa9d7", "5d499d91", "7edb040d", "871f41ea", "a124b997", "771480ce",
      "b3b91d0f", "f7fad884", "ae69afce",
    ],
    [T.rows]: [
      "1fdad60e", "35fff1c2", "716f1e3b", "f590fd82", "930469b9", "9b906940", "b9ab3800", "be25201e",
      "ed9c00da", "f0f82e53",
    ],
  },
  expected: {
    [T.numbers]: 15,
    [T.digits]: 16,
    [T.arranging]: 11,
    [T.rows]: 10,
  },
  total: 52,
};

export default plan;
