import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_AN_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Number Analogies",
  title: "Number Analogies",
  oneLineDefinition:
    "In a number analogy the first number is turned into the second by one rule, most often its square or cube, sometimes plus or minus 1, or a simple multiple; apply the same rule to the third number.",
  whyItMatters:
    "Eight of the twenty-four questions, five EASY and three MODERATE. Seven use a square or a cube, sometimes with 1 added or taken away or halved, and one divides by a fixed number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6annu-powers",
      name: "Squares, cubes and simple rules",
      intuition:
        "Most pairs hide a square or a cube. Ask: is the second number the first squared? Cubed? One more or one less than that? If not, try multiplying or dividing. Knowing squares to 15 and cubes to 10 by heart makes these instant.",
      definition:
        "- Try **square** (\\(n^2\\)), then **cube** (\\(n^3\\)).\n" +
        "- Then the square or cube **plus or minus 1**, or **half** of it.\n" +
        "- Then a simple **× or ÷** (18 to 6 is ÷ 3).\n" +
        "- In \"which pair\" questions, test the rule on **every** option pair.",
      table: {
        columns: ["n", "n squared", "n cubed"],
        rows: [
          { cells: ["2", "4", "8"] },
          { cells: ["3", "9", "27"] },
          { cells: ["4", "16", "64"] },
          { cells: ["5", "25", "125"] },
          { cells: ["6", "36", "216"] },
          { cells: ["7", "49", "343"] },
          { cells: ["8", "64", "512"] },
          { cells: ["9", "81", "729"] },
          { cells: ["10", "100", "1000"] },
          { cells: ["11", "121", "1331"] },
          { cells: ["12", "144", "1728"] },
        ],
        caption: "Squares of 13, 14 and 15 are 169, 196 and 225.",
      },
      selfCheckExample: {
        prompt: "7 : 49 :: 9 : ?",
        steps: ["Square."],
        answer: "81",
      },
      practiceSet: [
        { prompt: "6 : 216 :: 4 : ?", answer: "64 (cube)" },
        { prompt: "3 : 10 :: 5 : ?", answer: "26 (square + 1)" },
        { prompt: "36 : 6 :: 81 : ?", answer: "9 (square root)" },
        { prompt: "11 : 120 :: 9 : ?", answer: "80 (square − 1)" },
      ],
      pyqExampleId: "925cd918-daf0-419a-bb4d-9212b973e489",
      traps: [
        {
          title: "Stopping at the first rule that fits one pair",
          body: "2 : 4 fits both doubling and squaring. If the options only fit one of them, that one is the rule.",
        },
        {
          title: "Testing only the given pair in a which-pair question",
          body: "When the question asks which pair matches, apply the rule to every option; only one will fit.",
        },
      ],
    },
  ],
};
