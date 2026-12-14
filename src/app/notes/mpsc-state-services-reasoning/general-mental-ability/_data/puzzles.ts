import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_MN_PUZZLES_NOTE: SubtopicNote = {
  subtopicName: "Numbers, Letters and Words",
  title: "Numbers, Letters and Words",
  oneLineDefinition:
    "Find the rule behind a number series or grid, crack letter codes by their positions, set out relations, clocks and rows on paper, and fill blanks from the sentence's own clues.",
  whyItMatters:
    "Twenty-five questions in the bank: thirteen number series, analogies and grids, nine on codes, relations, clocks, order and routes, and three sentence completions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsmnpu-number",
      name: "Number series, analogies and grids",
      intuition:
        "Every number puzzle hides one operation. Test the simple ones in turn (differences, alternate terms, squares and cubes, sums) until one fits every case given.",
      definition:
        "1. **Series:** take the differences between terms; if they are not steady, take differences again or look at every second term.\n" +
        "2. **Number analogy:** find the operation that turns the first number into the second (a square, a cube, ±1, digit sums) and apply it to the third.\n" +
        "3. **Grids:** try a rule along each full row, then down each column; it must hold for every complete row or column.\n" +
        "4. **Numbers round a circle or figure:** combine the outer numbers (sum, product, sum of squares) to get the centre.\n" +
        "- Letters inside a number puzzle stand for their positions, A = 1 to Z = 26.",
      authoredExample: {
        prompt: "Find the next term: 5, 9, 17, 33, 65, ?",
        steps: [
          "Differences 4, 8, 16, 32 double each time.",
          "Or: each term is twice the last minus 1.",
          "65 × 2 − 1.",
        ],
        answer: "129",
      },
      selfCheckExample: {
        prompt: "Find the two missing numbers: 10, 50, 13, 45, 16, 40, ?, ?",
        steps: ["Odd places go up by 3: 10, 13, 16, 19.", "Even places go down by 5: 50, 45, 40, 35."],
        answer: "19, 35",
      },
      practiceSet: [
        { prompt: "5 : 24 :: 9 : ?", answer: "80", method: "5² − 1 = 24, so 9² − 1." },
        { prompt: "Find the missing number: 2, 6, 12, 20, 30, ?", answer: "42", method: "Differences 4, 6, 8, 10, 12." },
      ],
      pyqExampleId: "ffdd1ffe-5a1f-42bd-8f98-df3f7b8efb3b",
      traps: [
        {
          title: "Reading only neighbouring terms",
          body: "A series that jumps up and down is often two series woven together. Split it into odd and even places before looking for a rule.",
        },
        {
          title: "A rule that fits one row",
          body: "Many rules fit a single row. Check yours on every complete row or pair before you use it on the blank.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsmnpu-letter",
      name: "Codes, relations, clocks and order",
      intuition:
        "These puzzles are solved on paper: letters written as numbers, a family tree, the angles of two clock hands, positions counted from both ends of a row.",
      definition:
        "1. **Codes:** write each letter's position. Look for a shift (+k), opposite letters (pairs adding to 27, so A ↔ Z), or a reversed word.\n" +
        "2. **Relations:** draw a family tree, marking male or female and each generation.\n" +
        "3. **Clocks:** the minute hand moves 6° a minute, the hour hand 0.5° a minute; the angle between them is |30H − 5.5M|.\n" +
        "4. **Rows:** total = position from the left + position from the right − 1.\n" +
        "5. **Shortest routes on a grid:** the number of ways to reach a junction is the sum of the ways to reach the two junctions just before it.\n" +
        "- **Dictionary order:** compare words letter by letter until they differ.",
      authoredExample: {
        prompt: "In a code GARDEN is written TZIWVM. How is FLOWER written?",
        steps: [
          "G ↔ T, A ↔ Z, R ↔ I: each letter is swapped for its opposite (positions add to 27).",
          "F → U, L → O, O → L, W → D, E → V, R → I.",
        ],
        answer: "UOLDVI",
      },
      selfCheckExample: {
        prompt: "In a row, P is 7th from the left and 12th from the right. How many are in the row?",
        steps: ["7 + 12 − 1."],
        answer: "18",
      },
      practiceSet: [
        { prompt: "Find the angle between the hands of a clock at 3:40.", answer: "130°", method: "|90 − 220|." },
        { prompt: "How many shortest routes lead from one corner of a grid two blocks by two blocks to the opposite corner?", answer: "6", method: "Add the ways at each junction: 1, 2, 3, then 6." },
      ],
      pyqExampleId: "cc37ce47-9a88-4581-ac24-63fc3c124dff",
      traps: [
        {
          title: "A shift taken for opposite letters",
          body: "A → Z and B → Y are opposites, not a shift. Test two letters: a shift moves both the same way; opposites move them in opposite directions.",
        },
        {
          title: "Counting the person twice",
          body: "Positions from the left and from the right both include the person. Subtract 1 when you add them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsmnpu-words",
      name: "Sentence completion",
      intuition:
        "The sentence tells you what the blank must mean. Find the clue words, guess a word of your own, then pick the option closest to it.",
      definition:
        "1. Read the whole sentence and mark the signal words: **contrast** (although, but, yet) or **cause and result** (since, so, because).\n" +
        "2. Put your own word in the blank before you look at the options.\n" +
        "3. **Two blanks:** settle the easier one first and strike out options that fail it.\n" +
        "4. **'Two words that give sentences of similar meaning':** both words must fit and must mean nearly the same.",
      authoredExample: {
        prompt: "The scientist's ______ claims were soon proved false. (unfounded / verified / modest / cautious)",
        steps: [
          "'Proved false' says the claims had no basis.",
          "Verified is the opposite; modest and cautious do not fit 'proved false'.",
        ],
        answer: "unfounded",
      },
      selfCheckExample: {
        prompt: "Although the task looked simple, it proved ______. (easy / arduous / brief / pleasant)",
        steps: ["'Although' sets up a contrast with 'simple'."],
        answer: "arduous",
      },
      practiceSet: [
        { prompt: "Pick the two words that fit and give the same meaning: 'Her ______ manner put the guests at ease.' (cordial, hostile, genial, aloof)", answer: "cordial and genial", method: "Both mean warm and friendly." },
      ],
      pyqExampleId: "62f68eb0-fdbb-49fe-b11f-0056ae7f1af7",
      traps: [
        {
          title: "One good word in a pair",
          body: "In paired-word questions, an option with one fitting word and one misfit is wrong. Check both.",
        },
        {
          title: "Missing the contrast",
          body: "Words like 'although' turn the meaning round. Read the blank against the clause it contrasts with.",
        },
      ],
    },
  ],
};
