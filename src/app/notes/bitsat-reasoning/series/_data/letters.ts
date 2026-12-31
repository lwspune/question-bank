import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_SE_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Series",
  title: "Letter Series",
  oneLineDefinition:
    "Finding the next cluster by following each position separately.",
  whyItMatters:
    "5 questions, 3 of them EASY. Once the letters are numbers, this is simple adding and subtracting.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrse-positions",
      name: "One position at a time",
      intuition:
        "A cluster is several separate series written side by side. Solve the first letters, drop the options that disagree, and move to the second.",
      definition:
        "- **Positions**: A is 1, E is 5, J is 10, O is 15, T is 20, Y is 25.\n" +
        "- **Step**: may be forward (+) or backward (minus).\n" +
        "- **Own steps**: each place in the cluster has its own step.\n" +
        "- **Round the alphabet**: after Z comes A again, so add or subtract 26 when needed.\n" +
        "- **Use options**: one or two places usually leave a single choice.",
      visualizationSlug: "ssc-cluster-columns",
      formula: {
        label: "Going past Z or before A",
        latex: "\\text{position}>26\\Rightarrow \\text{subtract }26,\\qquad \\text{position}<1\\Rightarrow\\text{add }26",
      },
      authoredExample: {
        prompt: "Find the next term: CWD, EUG, GSJ, ?",
        steps: [
          "First letters C, E, G: \\(+2\\), so I.",
          "Second letters W, U, S: \\(-2\\), so Q.",
          "Third letters D, G, J: \\(+3\\), so M.",
        ],
        answer: "IQM",
      },
      selfCheckExample: {
        prompt: "Find the next term: XB, BZ, FX, ?",
        steps: [
          "First letters X, B, F move \\(+4\\) (X to B goes past Z), so J.",
          "Second letters B, Z, X move \\(-2\\), so V.",
        ],
        answer: "JV",
      },
      practiceSet: [
        { prompt: "Position of N?", answer: "\\(14\\)" },
        { prompt: "Letter 5 places after X?", answer: "C" },
        { prompt: "Letter 3 places before B?", answer: "Y" },
        { prompt: "Next: A, D, G, J, ?", answer: "M" },
        { prompt: "Next: Z, W, T, Q, ?", answer: "N" },
      ],
      pyqExampleId: "b41ce331-7968-4918-919b-246f35806627",
      traps: [
        {
          title: "Forgetting the wrap",
          body: "After Z the count restarts at A. Stopping at Z gives a wrong letter.",
        },
        {
          title: "Checking one place only",
          body: "Wrong choices often agree on the first letter. Test a second and a third place before you mark.",
        },
        {
          title: "Sharing one step",
          body: "Do not assume the second letter moves like the first. Work out its step from the given terms.",
        },
        {
          title: "Slip of one",
          body: "Counting the starting letter as the first step lands one short. Count the moves, not the letters.",
        },
      ],
    },
  ],
};
