import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_RN_EUCLID_NOTE: SubtopicNote = {
  subtopicName: "Euclid's Division Lemma",
  title: "Euclid's Division Lemma and the HCF by Repeated Division",
  oneLineDefinition:
    "Any positive integer a divided by a positive integer b leaves a quotient q and a remainder r with a = bq + r and r smaller than b; dividing again and again with the remainders gives the HCF.",
  whyItMatters:
    "2 questions, both in 2023: an MCQ that asked which number in 19 = 6 × 3 + 1 is the remainder, and a 2-mark OR that asked for the HCF of 72 and 120 by Euclid's division algorithm. This lemma is no longer in the present NCERT book, and the 2024 to 2026 papers did not ask it, so give it less time than the rest of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmrn-lemma-parts",
      name: "The four numbers in a = bq + r",
      intuition:
        "Share 47 sweets among 9 children. Each gets 5 and 2 are left over. The lemma just writes this sharing as one line: the total equals the number of children times each share, plus what is left.",
      definition:
        "- \\(a\\) is the number being divided (the **dividend**).\n" +
        "- \\(b\\) is the number you divide by (the **divisor**).\n" +
        "- \\(q\\) is the **quotient**, how many whole times \\(b\\) fits.\n" +
        "- \\(r\\) is the **remainder**, and it must satisfy \\(0 \\le r < b\\).\n" +
        "- A line like \\(50 = 7 \\times 6 + 8\\) is true arithmetic but not the lemma's form, because 8 is not less than 7.",
      formula: {
        label: "Euclid's division lemma",
        latex: "a = bq + r, \\quad 0 \\le r < b",
        symbols: [
          { symbol: "\\(a\\)", meaning: "dividend" },
          { symbol: "\\(b\\)", meaning: "divisor" },
          { symbol: "\\(q\\)", meaning: "quotient" },
          { symbol: "\\(r\\)", meaning: "remainder" },
        ],
      },
      authoredExample: {
        prompt: "Compare \\(47 = 9 \\times 5 + 2\\) with \\(a = bq + r\\). Name \\(a\\), \\(b\\), \\(q\\) and \\(r\\).",
        steps: [
          "The number on the left is the dividend: \\(a = 47\\).",
          "The number multiplied by the quotient is the divisor: \\(b = 9\\), and \\(q = 5\\).",
          "The number added at the end is the remainder: \\(r = 2\\). Check: \\(0 \\le 2 < 9\\).",
        ],
        answer: "\\(a = 47\\), \\(b = 9\\), \\(q = 5\\), \\(r = 2\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(95\\) divided by \\(8\\) in the form \\(a = bq + r\\).",
        steps: [
          "\\(8 \\times 11 = 88\\), and \\(95 - 88 = 7\\), which is less than 8.",
        ],
        answer: "\\(95 = 8 \\times 11 + 7\\)",
      },
      practiceSet: [
        { prompt: "Is \\(50 = 7 \\times 6 + 8\\) in the form of Euclid's lemma? If not, correct it.", answer: "No, since 8 is not less than 7. The lemma's form is \\(50 = 7 \\times 7 + 1\\)" },
        { prompt: "Write the lemma for \\(a = 100\\) and \\(b = 12\\).", answer: "\\(100 = 12 \\times 8 + 4\\)" },
      ],
      pyqExampleId: "eada386e-e5ed-49b9-80b9-07baafa326bc",
      traps: [
        {
          title: "Quotient taken for the remainder",
          body: "In \\(a = bq + r\\) the remainder is the number ADDED at the end, not the one multiplied. Match the line term by term before you pick an option.",
        },
        {
          title: "A remainder as big as the divisor",
          body: "If what is left is the divisor or more, one more share fits. The remainder must be less than \\(b\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmrn-euclid-hcf",
      name: "HCF by Euclid's division algorithm",
      intuition:
        "Whatever divides both numbers also divides the remainder. So the HCF of the two numbers equals the HCF of the smaller number and the remainder. Keep swapping for smaller pairs until the division comes out exact.",
      definition:
        "- **Step 1:** divide the larger number \\(c\\) by the smaller \\(d\\): \\(c = dq + r\\).\n" +
        "- **Step 2:** if \\(r = 0\\), the HCF is \\(d\\).\n" +
        "- **Step 3:** if \\(r \\neq 0\\), divide \\(d\\) by \\(r\\) and repeat.\n" +
        "- The divisor of the step that leaves remainder 0 is the HCF. Write every line in the form \\(a = bq + r\\).",
      formula: {
        label: "The key fact behind each step",
        latex: "c = dq + r \\;\\Rightarrow\\; \\text{HCF}(c, d) = \\text{HCF}(d, r)",
      },
      authoredExample: {
        prompt: "Find the HCF of 91 and 143 by Euclid's division algorithm.",
        steps: [
          "\\(143 = 91 \\times 1 + 52\\)",
          "\\(91 = 52 \\times 1 + 39\\)",
          "\\(52 = 39 \\times 1 + 13\\)",
          "\\(39 = 13 \\times 3 + 0\\)",
          "The remainder is now 0, so the HCF is the last divisor, 13.",
        ],
        answer: "HCF \\((91, 143) = 13\\)",
      },
      selfCheckExample: {
        prompt: "Find the HCF of 135 and 225 by Euclid's division algorithm.",
        steps: [
          "\\(225 = 135 \\times 1 + 90\\)",
          "\\(135 = 90 \\times 1 + 45\\)",
          "\\(90 = 45 \\times 2 + 0\\)",
        ],
        answer: "45",
      },
      practiceSet: [
        { prompt: "Find the HCF of 65 and 117 by Euclid's division algorithm.", answer: "\\(117 = 65 \\times 1 + 52\\), \\(65 = 52 \\times 1 + 13\\), \\(52 = 13 \\times 4 + 0\\): HCF 13" },
        { prompt: "Find the HCF of 385 and 1001 by Euclid's division algorithm.", answer: "\\(1001 = 385 \\times 2 + 231\\), \\(385 = 231 \\times 1 + 154\\), \\(231 = 154 \\times 1 + 77\\), \\(154 = 77 \\times 2 + 0\\): HCF 77" },
      ],
      pyqExampleId: "4fb28eb6-35df-4f68-a47e-0db8ce192ffe",
      traps: [
        {
          title: "Giving the last remainder",
          body: "The last remainder is 0. The HCF is the DIVISOR of that last line, which was the remainder of the line before it.",
        },
        {
          title: "Dividing the smaller by the larger",
          body: "Start with the larger number on the left. Dividing the smaller one first just gives quotient 0 and wastes a line.",
        },
        {
          title: "Prime factors instead of the algorithm",
          body: "When the question says \"by Euclid's division algorithm\", the division lines are the marks. A prime factor answer with the right HCF can still lose them.",
        },
      ],
    },
  ],
};
