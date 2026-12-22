import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSE_DIFFERENCES_NOTE: SubtopicNote = {
  subtopicName: "Difference Series",
  title: "Difference Series",
  oneLineDefinition:
    "Write the gap between each pair of neighbouring terms, find the rule the gaps follow, and use the next gap to reach the missing term.",
  whyItMatters:
    "Fifty-four questions in the bank, from 31 of the 32 shifts: forty-five EASY and nine MODERATE. Thirty-three are settled by one row of gaps that grows or shrinks by a fixed amount, nine need a second row (the gaps between the gaps), six have two steps taking turns, and six add squares or cubes. Eighteen put the blank in the middle of the series, so the known gaps on the right have to fix the rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrursedi-steady",
      name: "Gaps that grow by a fixed amount",
      intuition:
        "Most number series here are built by someone adding 12, then 16, then 20. Write the gaps under the series and the builder's plan shows itself: either the gaps are all equal, or they change by the same amount each time.",
      definition:
        "- **Gap row:** under each pair of neighbours, write the later term minus the earlier one. A falling series gives negative gaps; you may also write them as amounts taken away.\n" +
        "- **Equal gaps:** the series adds the same number every time.\n" +
        "- **Evenly changing gaps:** 17, 19, 21, 23 rise by 2, so the next gap is 25.\n" +
        "- **Multiples:** 13, 26, 39, 52 are 13 × 1, 2, 3, 4, so the next gap is 13 × 5 = 65.\n" +
        "- **Blank in the middle:** the blank spoils two gaps. Find the rule from the gaps you can see, fill the blank, then check both spoiled gaps.\n" +
        "- **Speed move:** when the four options end in different digits, the last digit of (last term + next gap) picks the answer without the full sum.",
      formula: {
        label: "Next term from the gap row",
        latex: "t_{n+1} = t_n + d_n \\qquad d_{n+1} = d_n + k",
        symbols: [
          { symbol: "\\(t_n\\)", meaning: "a term of the series" },
          { symbol: "\\(d_n\\)", meaning: "the gap after that term" },
          { symbol: "\\(k\\)", meaning: "the fixed amount by which the gaps change" },
        ],
      },
      authoredExample: {
        prompt: "What comes next: 46, 58, 74, 94, 118, ?",
        steps: [
          "Gaps: 12, 16, 20, 24. They rise by 4.",
          "The next gap is \\(24 + 4 = 28\\).",
          "\\(118 + 28 = 146\\).",
        ],
        answer: "146",
      },
      selfCheckExample: {
        prompt: "Find the missing term: 205, 184, ?, 148, 133, 120",
        steps: [
          "Known gaps: \\(-21\\) at the start, then \\(-15\\) and \\(-13\\) at the end. They change by 2, so the full row is \\(-21, -19, -17, -15, -13\\).",
          "\\(184 - 19 = 165\\), and check: \\(165 - 17 = 148\\).",
        ],
        answer: "165",
      },
      practiceSet: [
        { prompt: "What comes next: 14, 33, 52, 71, ?", answer: "90", method: "The gap is 19 every time." },
        { prompt: "What comes next: 9, 24, 54, 99, ?", answer: "159", method: "Gaps 15, 30, 45, then 60." },
        { prompt: "What comes next: 300, 290, 272, 246, ?", answer: "212", method: "Take away 10, 18, 26, then 34." },
        { prompt: "Find the missing term: 12, 19, ?, 39, 52", answer: "28", method: "Gaps 7, 9, 11, 13." },
      ],
      pyqExampleId: "9f5269e0-144f-4dff-b8ab-6985109fe74d",
      traps: [
        {
          title: "Adding the last gap again",
          body:
            "In 46, 58, 74, 94, 118 the last gap is 24, but the next gap is 28. 118 + 24 = 142 is exactly the kind of option printed to catch this.",
        },
        {
          title: "Checking only one side of a middle blank",
          body:
            "A blank in the middle sits in two gaps. A value that makes the gap before it right but the gap after it wrong is a wrong answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursedi-second",
      name: "The gaps between the gaps",
      intuition:
        "When the first row of gaps looks uneven, the rule is usually one row further down. Writing the gaps of the gaps turns a messy row into a short, simple one.",
      definition:
        "- **Second row:** the differences of the first gaps. It holds only three or four numbers, so look for the simplest rule.\n" +
        "- **Shapes seen in this bank:** a second row that rises evenly (4, 8, 12, then 16), one that takes turns between two values (+5, +11, +5, +11), and gaps that double (6, 12, 24, then 48).\n" +
        "- **Order of checks for any number series:** first gaps, then the second row, then ratios (divide), then squares and cubes, then the odd and even places as two separate series.\n" +
        "- **Taking turns:** when the second row alternates, count which of the two values comes next before adding.",
      authoredExample: {
        prompt: "What comes next: 4, 10, 23, 39, 62, 88, ?",
        steps: [
          "First gaps: 6, 13, 16, 23, 26. Not even.",
          "Second row: 7, 3, 7, 3. The values take turns, so the next is 7.",
          "Next gap \\(26 + 7 = 33\\), and \\(88 + 33 = 121\\).",
        ],
        answer: "121",
      },
      selfCheckExample: {
        prompt: "What comes next: 3, 8, 17, 32, 55, ?",
        steps: [
          "First gaps 5, 9, 15, 23; second row 4, 6, 8, so next 10.",
          "Next gap 33: \\(55 + 33 = 88\\).",
        ],
        answer: "88",
      },
      practiceSet: [
        { prompt: "What comes next: 2, 5, 12, 25, 46, ?", answer: "77", method: "Gaps 3, 7, 13, 21; second row 4, 6, 8, then 10." },
        { prompt: "What comes next: 10, 13, 19, 31, 55, ?", answer: "103", method: "Gaps 3, 6, 12, 24 double, so 48." },
        {
          prompt:
            "The first gaps of a series are 7, 11, 19, 23, and their differences take turns between two values. What is the next first gap?",
          answer: "31",
          method: "Second row 4, 8, 4, so next 8.",
        },
        { prompt: "What comes next: 20, 25, 39, 48, 66, ?", answer: "79", method: "Gaps 5, 14, 9, 18; second row +9, \\(-5\\), +9, then \\(-5\\)." },
      ],
      pyqExampleId: "1fa8d012-0dd0-480c-a2b5-44aadbccfe18",
      traps: [
        {
          title: "Using the wrong value of a turn-taking second row",
          body:
            "With a second row of +4, +9, +4, +9, the next change is +4. Adding +9 gives a nearby option that looks right because it uses a real number from the row.",
        },
        {
          title: "Reading doubling gaps as steady growth",
          body:
            "Gaps 6, 12, 24 rise by 6 and then 12, so they are doubling. The next gap is 48, not 30 or 36.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursedi-alternate",
      name: "Two steps taking turns, and two series woven together",
      intuition:
        "A series that rises, falls, rises, falls is often two simple rules sharing one line. Either the steps take turns, or the odd places and the even places are two separate series.",
      definition:
        "- **Steps taking turns:** gaps of +31, +62, +31, +62 or \\(-42\\), +27, \\(-42\\), +27. The next gap is the other one of the pair.\n" +
        "- **Woven series:** the 1st, 3rd and 5th terms form one series and the 2nd, 4th and 6th another. Split them and solve each on its own.\n" +
        "- **Signal:** terms that jump up and down, or every other term being close to the term two places back.\n" +
        "- **A blank in a woven series** belongs to one of the two strands only. Fill it from its own strand.",
      authoredExample: {
        prompt: "Find the missing term: 150, 65, 138, ?, 126, 89",
        steps: [
          "The terms jump up and down, so split them.",
          "Odd places: 150, 138, 126 fall by 12. Even places: 65, ?, 89.",
          "89 \\(-\\) 65 = 24 over two steps, so the even places rise by 12: \\(65 + 12 = 77\\).",
        ],
        answer: "77",
      },
      selfCheckExample: {
        prompt: "What comes next: 210, 174, 199, 163, 188, ?",
        steps: ["Steps: \\(-36\\), +25, \\(-36\\), +25. The next is \\(-36\\): \\(188 - 36 = 152\\)."],
        answer: "152",
      },
      practiceSet: [
        { prompt: "What comes next: 40, 49, 64, 73, 88, ?", answer: "97", method: "+9 and +15 take turns." },
        { prompt: "What comes next: 5, 100, 10, 90, 15, 80, ?", answer: "20", method: "Odd places 5, 10, 15 rise by 5." },
        { prompt: "What comes next: 500, 470, 485, 455, 470, ?", answer: "440", method: "\\(-30\\) and +15 take turns." },
      ],
      pyqExampleId: "4e2e77b6-6c24-4879-ba12-a5dabcf4cf52",
      traps: [
        {
          title: "Taking gaps straight across a woven series",
          body:
            "In 150, 65, 138, 77, 126, 89 the gaps go \\(-85\\), +73, \\(-61\\) and hide the rule. Split the odd and even places first and each strand has one steady step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrursedi-powers",
      name: "Squares and cubes as gaps",
      intuition:
        "Some gap rows jump unevenly but every gap is a number you know: 1, 4, 9, 16 or 1, 8, 27, 64. Knowing the squares and cubes by sight turns those rows from puzzles into lookups.",
      definition:
        "- **Squares to know:** 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225.\n" +
        "- **Cubes to know:** 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000.\n" +
        "- **Shapes seen in this bank:** gaps of consecutive squares, gaps of consecutive cubes, and squares and cubes taking turns (1², 2³, 3², 4³, then 5²).\n" +
        "- Gaps may also run backwards: reading 65, 40, 24, 15, 11, 10 from the right gives gaps of 1, 4, 9, 16, 25.\n" +
        "- **Speed move:** if the gaps are uneven but each is a familiar number, test squares and cubes before anything else.",
      formula: {
        label: "Square and cube gaps",
        latex: "d_n = n^2 \\quad \\text{or} \\quad d_n = n^3",
        symbols: [{ symbol: "\\(d_n\\)", meaning: "the n-th gap of the series" }],
      },
      authoredExample: {
        prompt: "What comes next: 12, 13, 17, 26, 42, ?",
        steps: [
          "Gaps: 1, 4, 9, 16. These are \\(1^2, 2^2, 3^2, 4^2\\).",
          "The next gap is \\(5^2 = 25\\): \\(42 + 25 = 67\\).",
        ],
        answer: "67",
      },
      selfCheckExample: {
        prompt: "Find the missing term: 50, 51, ?, 86, 150, 275",
        steps: [
          "Known gaps: 1, then 64 and 125 at the end. These are cubes, so the gaps are 1, 8, 27, 64, 125.",
          "\\(51 + 8 = 59\\), and check: \\(59 + 27 = 86\\).",
        ],
        answer: "59",
      },
      practiceSet: [
        { prompt: "What is \\(7^3\\)?", answer: "343" },
        { prompt: "What comes next: 3, 7, 16, 32, 57, ?", answer: "93", method: "Gaps 4, 9, 16, 25, then 36." },
        { prompt: "What comes next: 1, 5, 32, 48, 173, ?", answer: "209", method: "Gaps \\(2^2, 3^3, 4^2, 5^3\\), then \\(6^2 = 36\\)." },
        { prompt: "What comes next: 100, 99, 95, 86, 70, ?", answer: "45", method: "Take away 1, 4, 9, 16, then 25." },
      ],
      pyqExampleId: "236dc1a0-c9bc-40ab-856d-15a6e4e93ed2",
      traps: [
        {
          title: "Reading 64 as only a square",
          body:
            "64 is \\(8^2\\) and also \\(4^3\\). In a gap row of 1, 8, 27, 64 it is the cube \\(4^3\\) and the next gap is 125; in a row of 25, 36, 49, 64 it is the square \\(8^2\\) and the next gap is 81. Read its neighbours before deciding.",
        },
        {
          title: "Squaring the wrong number",
          body:
            "Count which square comes next: after gaps of 1, 4, 9, 16 the next is \\(5^2 = 25\\). Jumping to \\(6^2\\) skips a step and lands on a printed wrong option.",
        },
      ],
    },
  ],
};
