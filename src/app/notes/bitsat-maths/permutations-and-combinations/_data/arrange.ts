import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_PC_ARRANGE_NOTE: SubtopicNote = {
  subtopicName: "Arrangements, Selections and Rules",
  title: "Arrangements, Selections and Rules",
  oneLineDefinition:
    "Counting arrangements and selections when places, repeats or tables add a condition.",
  whyItMatters:
    "8 questions, 4 of them EASY. A small set of ideas covers all of them, so learn each one well.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmpc-places",
      name: "Fixed places, together and apart",
      intuition:
        "A condition on some objects is easiest when you place those objects first. The others then take whatever places remain, with no condition left on them.",
      definition:
        "- **Repeats**: \\(n\\) letters with \\(p\\) alike and \\(q\\) alike give \\(\\dfrac{n!}{p!\\,q!}\\) words.\n" +
        "- **Fixed places**: fill the restricted places first, then the rest. Multiply.\n" +
        "- **Together**: tie the letters into one block, arrange, then arrange inside the block.\n" +
        "- **Apart (two letters)**: total minus together.\n" +
        "- Alike letters need no swapping inside a block.",
      formula: {
        label: "Two letters kept apart",
        latex: "\\text{apart}=\\text{total}-\\text{together}",
      },
      authoredExample: {
        prompt: "In how many ways can the letters of BALCONY be arranged so that the vowels take only even places?",
        steps: [
          "Vowels A, O. Even places: 2, 4, 6.",
          "Vowels: \\(3\\times2=6\\) ways.",
          "The 5 consonants fill the rest: \\(5!=120\\).",
        ],
        answer: "\\(720\\)",
      },
      selfCheckExample: {
        prompt: "Rearrange the digits of 1123344 so that the odd digits sit in odd places. How many numbers?",
        steps: [
          "Odd digits 1, 1, 3, 3 take places 1, 3, 5, 7: \\(\\dfrac{4!}{2!\\,2!}=6\\).",
          "Digits 2, 4, 4 take the rest: \\(\\dfrac{3!}{2!}=3\\).",
        ],
        answer: "\\(18\\)",
      },
      practiceSet: [
        { prompt: "Words from the letters of APPLE?", answer: "\\(60\\)" },
        { prompt: "Words from DOG with D and O together?", answer: "\\(4\\)" },
        { prompt: "Words from TABLE with A and E apart?", answer: "\\(72\\)" },
        { prompt: "Words from NOON?", answer: "\\(6\\)" },
      ],
      pyqExampleId: "9b514083-f420-41f5-bac6-3a62bc51645c",
      traps: [
        {
          title: "Restricted group goes first",
          body: "If you place the free letters first, the number of allowed places keeps changing. Fill the restricted places before anything else.",
        },
        {
          title: "Forgetting the repeats",
          body: "Swapping two equal letters gives the same word. Divide by the factorial of each repeat, both in the total and in the block count.",
        },
        {
          title: "Order inside the block",
          body: "Two different letters in a block can be written in 2 orders. Two equal letters can be written in only 1.",
        },
        {
          title: "Choose or arrange",
          body: "Places for different letters must be counted with order (permutations). Choosing places only is too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmpc-digits",
      name: "Digit strings with repeats",
      intuition:
        "First decide which digit repeats, or which places it takes. After that the count is a simple product.",
      definition:
        "- Each of \\(n\\) places with \\(k\\) choices gives \\(k^n\\) strings.\n" +
        "- A digit used exactly \\(m\\) times: choose its places in \\( {}^nC_m\\) ways, fill the others from the remaining digits.\n" +
        "- \"Only and all\" these digits means every digit appears at least once.\n" +
        "- With one digit used twice: count the choice of that digit, then arrange with \\(\\dfrac{n!}{2!}\\).",
      formula: {
        label: "A digit used exactly m times",
        latex: "{}^nC_m\\,(k-1)^{n-m}",
      },
      authoredExample: {
        prompt: "How many 5 digit numbers use only and all the digits 2, 4, 6 and 8?",
        steps: [
          "One digit appears twice: 4 choices.",
          "Arrange: \\(\\dfrac{5!}{2!}=60\\).",
        ],
        answer: "\\(4\\times60=240\\)",
      },
      selfCheckExample: {
        prompt: "How many 5 digit numbers use only the digits 4, 5, 6 and contain the digit 4 exactly three times?",
        steps: [
          "Places for 4: \\( {}^5C_3=10\\).",
          "The other 2 places: \\(2^2=4\\).",
        ],
        answer: "\\(40\\)",
      },
      practiceSet: [
        { prompt: "3 digit strings from 1, 2 (repeats allowed)?", answer: "\\(8\\)" },
        { prompt: "4 digit strings from 1, 2, 3 with 3 exactly once?", answer: "\\(32\\)" },
        { prompt: "Words from the letters of AAB?", answer: "\\(3\\)" },
        { prompt: "Ways to pick 2 places out of 6?", answer: "\\(15\\)" },
      ],
      pyqExampleId: "1fbe6fbd-645f-4b0c-8794-ddcfc17d870f",
      traps: [
        {
          title: "Using permutations for equal digits",
          body: "The places of one repeated digit are chosen with \\( {}^nC_m\\). \\( {}^nP_m\\) counts the same number again and again.",
        },
        {
          title: "Missing the choice of the repeated digit",
          body: "Any of the digits can be the one used twice. Multiply by that number of choices.",
        },
        {
          title: "Base and power swapped",
          body: "Each free place has the same number of choices, so it is choices raised to the number of places, not the other way round.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmpc-round",
      name: "Splitting guests between round tables",
      intuition:
        "At a round table a rotation is not a new seating, so \\(n\\) people give \\((n-1)!\\) ways. With two tables, first decide who goes where.",
      definition:
        "- \\(n\\) different people round one table: \\((n-1)!\\).\n" +
        "- Choose the group for the first table with \\( {}^nC_m\\); the others go to the second.\n" +
        "- Seat each table separately and multiply.\n" +
        "- The two tables here are different (they have different sizes or names).",
      visualizationSlug: "cet-round-table-gaps",
      formula: {
        label: "Two round tables of m and n minus m",
        latex: "{}^nC_m\\,(m-1)!\\,(n-m-1)!",
      },
      authoredExample: {
        prompt: "Nine guests sit at two round tables, 4 at one and 5 at the other. In how many ways?",
        steps: [
          "Choose the 4: \\( {}^9C_4=126\\).",
          "Seat them: \\(3!\\times4!=144\\).",
        ],
        answer: "\\(126\\times144=18144\\)",
      },
      selfCheckExample: {
        prompt: "Eight people sit with 4 at a red round table and 4 at a blue round table. How many ways?",
        steps: [
          "Choose the red group: \\( {}^8C_4=70\\).",
          "Seat each table: \\(3!\\times3!=36\\).",
        ],
        answer: "\\(2520\\)",
      },
      practiceSet: [
        { prompt: "5 people round one table?", answer: "\\(24\\)" },
        { prompt: "Choose 3 of 7 people?", answer: "\\(35\\)" },
        { prompt: "4 people round one table?", answer: "\\(6\\)" },
        { prompt: "6 people, 3 and 3 at two named tables?", answer: "\\(80\\)" },
      ],
      pyqExampleId: "86bcb04a-64f0-4362-9e28-e9831759a80c",
      traps: [
        {
          title: "Using n factorial at a round table",
          body: "Rotations of one seating are the same. Use \\((n-1)!\\) for each table.",
        },
        {
          title: "Skipping the split",
          body: "Seating each table is not enough: you must also choose which guests sit at which table.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmpc-pascal",
      name: "Adding combinations with Pascal's rule",
      intuition:
        "Two neighbouring combinations in the same row of Pascal's triangle add to the one below them. Repeating this collapses a long sum into one term.",
      definition:
        "- \\( {}^nC_r+{}^nC_{r-1}={}^{n+1}C_r\\).\n" +
        "- \\( {}^nC_k={}^nC_{n-k}\\): use it to make the lower numbers run in order.\n" +
        "- Split a middle coefficient (like 2) into two ones, pair neighbours, then add again.\n" +
        "- Each round of pairing raises the top number by one.",
      visualizationSlug: "bt-pascal-triangle",
      formula: {
        label: "Pascal's rule",
        latex: "{}^nC_r+{}^nC_{r-1}={}^{n+1}C_r",
      },
      authoredExample: {
        prompt: "Simplify \\( {}^nC_r+2\\,{}^nC_{r-1}+{}^nC_{r-2}\\).",
        steps: [
          "Split: \\(({}^nC_r+{}^nC_{r-1})+({}^nC_{r-1}+{}^nC_{r-2})\\).",
          "This is \\( {}^{n+1}C_r+{}^{n+1}C_{r-1}\\).",
        ],
        answer: "\\( {}^{n+2}C_r\\)",
      },
      selfCheckExample: {
        prompt: "Find the value of \\( {}^{10}C_4+{}^{10}C_3\\).",
        steps: [
          "Pascal gives \\( {}^{11}C_4\\).",
          "\\(\\dfrac{11\\cdot10\\cdot9\\cdot8}{24}=330\\).",
        ],
        answer: "\\(330\\)",
      },
      practiceSet: [
        { prompt: "\\( {}^7C_2+{}^7C_1\\)?", answer: "\\( {}^8C_2=28\\)" },
        { prompt: "\\( {}^9C_7\\) equals which smaller form?", answer: "\\( {}^9C_2\\)" },
        { prompt: "\\( {}^5C_3+{}^5C_2\\)?", answer: "\\(20\\)" },
        { prompt: "\\( {}^nC_{n-2}\\) equals?", answer: "\\( {}^nC_2\\)" },
      ],
      pyqExampleId: "688f3b40-8058-4952-b18a-580a3b167ab8",
      traps: [
        {
          title: "Counting the rounds wrongly",
          body: "The top rises by one for each round of pairing, not for each term in the sum.",
        },
        {
          title: "Pairing terms that are not neighbours",
          body: "The rule needs lower numbers that differ by exactly 1. Flip with \\( {}^nC_{n-k}\\) first if they look different.",
        },
        {
          title: "Expanding instead of pairing",
          body: "Writing every term out as factorials is slow and easy to get wrong. Look for the pattern of Pascal's rule first.",
        },
      ],
    },
  ],
};
