import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_PC_NUMBERS_NOTE: SubtopicNote = {
  subtopicName: "Forming Numbers",
  title: "Forming Numbers",
  oneLineDefinition:
    "Counting numbers made from given digits, with and without repetition, and adding all of them.",
  whyItMatters:
    "12 questions, 5 from 2025. Fill the restricted place first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kempc-norepeat",
      name: "Digits without repetition",
      intuition:
        "Each place takes one digit away from the next. The first place cannot be 0, and an even number restricts the last place, so these two are filled first.",
      definition:
        "- Multiply the number of choices, place by place.\n" +
        "- Even, or divisible by 5: decide the last digit first.\n" +
        "- If 0 can be the last digit, make two cases: last digit 0, and last digit not 0.\n" +
        "- \"Greater than 7000\": add the longer numbers, which are all greater.",
      formula: {
        label: "Case split",
        latex: "\\text{total}=(\\text{last digit }0)+(\\text{last digit not }0)",
      },
      authoredExample: {
        prompt: "How many 4-digit multiples of 5 can be formed from 0, 1, 2, 5, 6 without repetition?",
        steps: [
          "Last digit 0: \\(4\\cdot3\\cdot2=24\\).",
          "Last digit 5: first place 3 ways, then \\(3\\cdot2\\): 18.",
        ],
        answer: "42",
      },
      selfCheckExample: {
        prompt: "How many 4-digit even numbers can be formed from 1, 2, 3, 4, 5 without repetition?",
        steps: [
          "Last digit: 2 ways. Others: \\(4\\cdot3\\cdot2\\).",
        ],
        answer: "48",
      },
      practiceSet: [
        { prompt: "3-digit numbers from 1 to 6, no repetition?", answer: "120" },
        { prompt: "3-digit numbers from 0, 1, 2, 3, no repetition?", answer: "18" },
        { prompt: "4-digit numbers from 0, 1, 2, 3, no repetition?", answer: "18" },
        { prompt: "3-digit odd numbers from 2, 3, 4, 6, no repetition?", answer: "6" },
      ],
      pyqExampleId: "8c2db86a-368e-444d-9456-4fb03c0cf86b",
      traps: [
        {
          title: "Zero in front",
          body: "\\(5!=120\\) arrangements of 0, 2, 4, 6, 8 include 24 that begin with 0. The answer is 96, and KEAM printed 120 as well.",
        },
        {
          title: "Do not forget the longer numbers",
          body: "With five digits available, every 5-digit number is above 7000. Counting only the 4-digit ones gives 48 in place of 168.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempc-repeat",
      name: "Repetition and independent choices",
      intuition:
        "When a digit may be used again, every place has the same number of choices. The total is then a power.",
      definition:
        "- \\(k\\) digits, \\(m\\) places, repetition allowed: \\(k^m\\), less for a restricted first place.\n" +
        "- With digits 0 and one other: the first place is fixed, so there are \\(2^{m-1}\\) numbers of \\(m\\) digits.\n" +
        "- \"At most seven digits\": add the counts for 1 digit, 2 digits, and so on.\n" +
        "- Independent steps multiply.",
      formula: {
        label: "Multiplication rule",
        latex: "\\text{ways}=a\\cdot b\\cdot c\\cdots",
      },
      authoredExample: {
        prompt: "How many 3-digit numbers greater than 800 can be formed from 0, 3, 8, 9 with repetition?",
        steps: [
          "First digit 8 or 9: \\(2\\cdot4\\cdot4=32\\).",
          "800 itself is not greater than 800.",
        ],
        answer: "31",
      },
      selfCheckExample: {
        prompt: "A test has 6 true or false questions. In how many ways can all be answered?",
        steps: [
          "Two choices for each question.",
        ],
        answer: "64",
      },
      practiceSet: [
        { prompt: "4-digit numbers from 2, 3, 6 with repetition?", answer: "81" },
        { prompt: "3-digit numbers from 0, 1, 5 with repetition?", answer: "18" },
        { prompt: "3 shirts, 4 trousers, 2 caps: outfits?", answer: "24" },
        { prompt: "\\(1+3+9+27\\)?", answer: "40" },
      ],
      pyqExampleId: "c5baf25a-cb61-467a-a52d-2613d6f5f887",
      traps: [
        {
          title: "Leading zero again",
          body: "Five places with 0 and 1 seem to give \\(2^5=32\\). The first digit must be 1, so the answer is 16.",
        },
        {
          title: "Add for at most",
          body: "For at most seven digits the total is \\(1+2+\\dots+64=127\\). The numbers with exactly seven digits are only 64.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kempc-total",
      name: "Sum of all the numbers formed",
      intuition:
        "By symmetry each digit stands in each place equally often. So the sum of one column is known, and the columns differ only by powers of 10.",
      definition:
        "- Each digit is in a given place \\(\\dfrac{\\text{count}}{\\text{number of digits}}\\) times.\n" +
        "- Sum \\(=\\) (times) \\(\\times\\) (sum of the digits) \\(\\times111\\dots1\\).\n" +
        "- Use 11 for two places, 111 for three, 1111 for four.",
      formula: {
        label: "Sum of three-digit numbers",
        latex: "S=t\\,(d_1+d_2+\\dots)\\cdot111",
      },
      authoredExample: {
        prompt: "Find the sum of all 4-digit numbers formed from 2, 4, 6, 9 without repetition.",
        steps: [
          "24 numbers, so each digit is 6 times in each place.",
          "\\(6\\cdot21\\cdot1111\\).",
        ],
        answer: "139986",
      },
      selfCheckExample: {
        prompt: "Find the sum of all 2-digit numbers formed from 1, 5, 8 without repetition.",
        steps: [
          "6 numbers, each digit twice in each place.",
          "\\(2\\cdot14\\cdot11\\).",
        ],
        answer: "308",
      },
      practiceSet: [
        { prompt: "How many 3-digit numbers from 5 digits, no repetition?", answer: "60" },
        { prompt: "Then each digit is in the units place how often?", answer: "12" },
        { prompt: "Average of all 3-digit numbers formed from 2, 4, 6?", answer: "444" },
        { prompt: "Sum of 12 and 21 by this rule?", answer: "33" },
      ],
      pyqExampleId: "f9f670b3-c59c-42c4-ae9f-9675659c1ccb",
      traps: [
        {
          title: "Times per place",
          body: "From four digits, 24 numbers are formed and each digit is in a place 6 times. Using 24 or 3 changes the answer.",
        },
        {
          title: "Estimate it",
          body: "The sum is the count times the average. For 24 numbers with average 277.5 it is 6660. Options far from this can be removed.",
        },
      ],
    },
  ],
};
