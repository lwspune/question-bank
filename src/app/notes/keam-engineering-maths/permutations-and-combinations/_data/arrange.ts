import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_PC_ARRANGE_NOTE: SubtopicNote = {
  subtopicName: "Arranging People and Letters",
  title: "Arranging People and Letters",
  oneLineDefinition:
    "Rows with people together or alternate, and words with repeated letters.",
  whyItMatters:
    "4 questions, 2 from 2026. Tie, alternate or divide: one idea settles each question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kempc-together",
      name: "Together and alternate",
      intuition:
        "Things that must stay together act as one object. After arranging the objects, arrange the things inside the block.",
      definition:
        "- Together: tie them, arrange the units, then multiply by the arrangements inside.\n" +
        "- Alternate with \\(k\\) and \\(k+1\\) people: one pattern only, \\(k!\\,(k+1)!\\).\n" +
        "- Alternate with \\(k\\) and \\(k\\) people: two patterns, \\(2\\,(k!)^2\\).\n" +
        "- Never together = total \\(-\\) together.",
      formula: {
        label: "Block of k things",
        latex: "(m+1)!\\cdot k!\\quad\\text{with }m\\text{ other things}",
      },
      authoredExample: {
        prompt: "In how many ways can 5 boys and 2 girls stand in a row with the girls together?",
        steps: [
          "Six units: \\(6!=720\\). Inside: \\(2!\\).",
        ],
        answer: "1440",
      },
      selfCheckExample: {
        prompt: "In how many ways can 4 men and 4 women stand alternately in a row?",
        steps: [
          "Two patterns: \\(2\\cdot4!\\cdot4!\\).",
        ],
        answer: "1152",
      },
      practiceSet: [
        { prompt: "3 boys, 2 girls alternate in a row?", answer: "12" },
        { prompt: "4 people, two of them together?", answer: "12" },
        { prompt: "4 people, those two not together?", answer: "12" },
        { prompt: "5 people in a row, one fixed at the left end?", answer: "24" },
      ],
      pyqExampleId: "870bba32-073f-436a-91a5-2836c42f8105",
      traps: [
        {
          title: "Multiply inside the block",
          body: "\\(5!=120\\) counts only the places of the block. KEAM printed 120 where the answer is \\(120\\cdot3!=720\\).",
        },
        {
          title: "One pattern or two",
          body: "4 girls and 3 boys alternate only as G B G B G B G. Doubling gives 288, which is printed too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempc-letters",
      name: "Words with repeated letters",
      intuition:
        "Exchanging two equal letters does not make a new word. So divide by the arrangements of each group of equal letters.",
      definition:
        "- \\(\\dfrac{N!}{p!\\,q!\\dots}\\) for \\(N\\) letters with groups of \\(p,q,\\dots\\) equal letters.\n" +
        "- Fix the given ends first. Then count only the letters that are left.\n" +
        "- \"Starts and ends with the same letter\": one case for each letter that occurs at least twice.",
      formula: {
        label: "Repeated letters",
        latex: "\\dfrac{N!}{p!\\,q!\\cdots}",
      },
      authoredExample: {
        prompt: "In how many arrangements of LETTER are the first and the last letters the same?",
        steps: [
          "E at both ends: L, T, T, R in the middle, \\(\\dfrac{4!}{2!}=12\\).",
          "T at both ends: L, E, E, R, again 12.",
        ],
        answer: "24",
      },
      selfCheckExample: {
        prompt: "How many arrangements does the word SUCCESS have?",
        steps: [
          "7 letters: S three times, C twice.",
          "\\(\\dfrac{5040}{6\\cdot2}\\).",
        ],
        answer: "420",
      },
      practiceSet: [
        { prompt: "Arrangements of LEVEL?", answer: "30" },
        { prompt: "Arrangements of BOOK?", answer: "12" },
        { prompt: "Arrangements of BOOK beginning with K?", answer: "3" },
        { prompt: "Arrangements of AAAB?", answer: "4" },
      ],
      pyqExampleId: "41b136f2-34b0-4e30-b58e-eac50b59061a",
      traps: [
        {
          title: "Count again after fixing",
          body: "In BANANA with A at both ends, only one A is left in the middle. So divide by \\(2!\\) for the N only.",
        },
        {
          title: "Fixed letters have no factorial",
          body: "If I is first and P is last, the other 10 letters give \\(\\dfrac{10!}{3!\\,2!\\,4!}\\). Do not use \\(12!\\).",
        },
      ],
    },
  ],
};
