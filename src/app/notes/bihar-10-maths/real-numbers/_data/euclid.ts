import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_RN_EUCLID_NOTE: SubtopicNote = {
  subtopicName: "Euclid's Division Lemma",
  title: "Euclid's Division Lemma and the HCF by Repeated Division",
  oneLineDefinition:
    "For positive integers a and b there are unique integers q and r with a = bq + r and 0 ≤ r < b; using this again and again gives the HCF of two numbers.",
  whyItMatters:
    "8 questions, from every paper of 2024 to 2026. Three were Section B written answers: the HCF of 252 and 594 (2024) and of 504 and 1188 (2025) by Euclid's algorithm, and the largest number that divides 245 and 1037 leaving remainder 5 (2026). Five were Section A MCQs: finding a from a = bq + r, the condition on r, the form of an odd number, and an HCF by the algorithm. The present NCERT book has dropped this section, but the Bihar paper asks it every year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmrn-lemma",
      name: "The division lemma a = bq + r",
      intuition:
        "Divide a by b the usual long way. You get a quotient q and a remainder r. The remainder is never negative and always smaller than the divisor. The lemma writes that long division as one line.",
      definition:
        "- **Euclid's division lemma:** for positive integers \\(a\\) and \\(b\\) there are unique integers \\(q\\) and \\(r\\) with \\(a = bq + r\\) and \\(0 \\le r < b\\).\n" +
        "- \\(a\\) is the dividend, \\(b\\) the divisor, \\(q\\) the quotient and \\(r\\) the remainder.\n" +
        "- To find \\(a\\): multiply \\(b\\) by \\(q\\), then add \\(r\\).\n" +
        "- **Forms of integers:** with \\(b = 2\\), every positive integer is \\(2q\\) (even) or \\(2q + 1\\) (odd). With \\(b = 4\\), it is \\(4q\\), \\(4q + 1\\), \\(4q + 2\\) or \\(4q + 3\\), and only \\(4q + 1\\) and \\(4q + 3\\) are odd.\n" +
        "- The present NCERT book has dropped this section; the Bihar paper asked it in 2024, 2025 and 2026.",
      formula: {
        label: "Division lemma",
        latex: "a = bq + r, \\quad 0 \\le r < b",
        symbols: [
          { symbol: "\\(b\\)", meaning: "divisor" },
          { symbol: "\\(q\\)", meaning: "quotient" },
          { symbol: "\\(r\\)", meaning: "remainder" },
        ],
      },
      authoredExample: {
        prompt: "In the division lemma \\(a = bq + r\\), \\(b = 23\\), \\(q = 14\\) and \\(r = 9\\). Find \\(a\\).",
        steps: [
          "\\(a = bq + r\\)",
          "\\(a = 23 \\times 14 + 9 = 322 + 9\\)",
        ],
        answer: "\\(a = 331\\)",
      },
      selfCheckExample: {
        prompt: "Write 158 in the form \\(a = bq + r\\) with \\(b = 12\\).",
        steps: [
          "\\(12 \\times 13 = 156\\), and \\(158 - 156 = 2\\).",
          "\\(0 \\le 2 < 12\\), so the remainder is allowed.",
        ],
        answer: "\\(158 = 12 \\times 13 + 2\\)",
      },
      practiceSet: [
        { prompt: "Find \\(a\\) if \\(b = 9\\), \\(q = 8\\) and \\(r = 5\\) in \\(a = bq + r\\).", answer: "\\(9 \\times 8 + 5 = 77\\)" },
        { prompt: "Can the remainder be 7 when a number is divided by 7?", answer: "No: the remainder must be less than 7, so it is one of 0 to 6" },
        { prompt: "For a positive integer \\(q\\), which of \\(8q\\), \\(8q + 3\\), \\(8q + 6\\) is odd?", answer: "\\(8q + 3\\)" },
      ],
      pyqExampleId: "5f53a53f-67af-47c5-981d-f9295ef0deb5",
      traps: [
        {
          title: "A remainder as big as the divisor",
          body: "\\(50 = 7 \\times 6 + 8\\) is true as arithmetic but breaks the lemma, because 8 is not less than 7. The right form is \\(50 = 7 \\times 7 + 1\\).",
        },
        {
          title: "Calling an odd form even",
          body: "\\(10q\\) is even, so \\(10q + 3\\) is odd. Adding an even number keeps it even; adding an odd number makes it odd.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmrn-euclid-hcf",
      name: "HCF by Euclid's division algorithm",
      intuition:
        "Any number that divides both a and b also divides the remainder r. So the HCF of a and b is the HCF of b and r, which are smaller. Keep dividing until the remainder is 0; the divisor at that step is the HCF.",
      definition:
        "- **Step 1:** divide the larger number by the smaller: \\(c = dq + r\\).\n" +
        "- **Step 2:** if \\(r = 0\\), then \\(d\\) is the HCF. If not, divide \\(d\\) by \\(r\\).\n" +
        "- **Step 3:** repeat with the new divisor and remainder until the remainder is 0. The divisor at that last step is the HCF.\n" +
        "- Write every division as its own line \\(c = dq + r\\): a written answer earns its marks for these lines.",
      formula: {
        label: "Euclid's step",
        latex: "\\text{HCF}(c, d) = \\text{HCF}(d, r)",
      },
      authoredExample: {
        prompt: "Use Euclid's division algorithm to find the HCF of 420 and 130.",
        steps: [
          "\\(420 = 130 \\times 3 + 30\\)",
          "\\(130 = 30 \\times 4 + 10\\)",
          "\\(30 = 10 \\times 3 + 0\\)",
          "The remainder is 0 and the divisor at this step is 10.",
        ],
        answer: "HCF\\((420, 130) = 10\\)",
      },
      selfCheckExample: {
        prompt: "Find the HCF of 391 and 299 by Euclid's division algorithm.",
        steps: [
          "\\(391 = 299 \\times 1 + 92\\)",
          "\\(299 = 92 \\times 3 + 23\\)",
          "\\(92 = 23 \\times 4 + 0\\)",
        ],
        answer: "HCF \\(= 23\\)",
      },
      practiceSet: [
        { prompt: "Find the HCF of 1008 and 156 by Euclid's division algorithm.", answer: "\\(1008 = 156 \\times 6 + 72\\), \\(156 = 72 \\times 2 + 12\\), \\(72 = 12 \\times 6 + 0\\): HCF 12" },
        { prompt: "Find the HCF of 455 and 42 by Euclid's division algorithm.", answer: "\\(455 = 42 \\times 10 + 35\\), \\(42 = 35 \\times 1 + 7\\), \\(35 = 7 \\times 5 + 0\\): HCF 7" },
      ],
      pyqExampleId: "2af03b26-7a5c-4961-be9d-39c5e3d56082",
      traps: [
        {
          title: "Dividing by the wrong number",
          body: "After \\(420 = 130 \\times 3 + 30\\), the next line divides 130 by 30. Going back to 420, or dividing 30 by 130, breaks the chain.",
        },
        {
          title: "Picking the wrong line for the answer",
          body: "The HCF is the divisor in the line whose remainder is 0, which is the last non-zero remainder. It is not the 0 itself, and not the first quotient.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmrn-remainder-hcf",
      name: "The largest number that leaves given remainders",
      intuition:
        "If a number leaves remainder 7 when it divides 398, it divides 391 exactly. So take each remainder away first. The largest number that divides both results is their HCF.",
      definition:
        "- The largest number that divides \\(x\\) and \\(y\\) leaving remainders \\(r_1\\) and \\(r_2\\) is HCF\\((x - r_1, y - r_2)\\).\n" +
        "- Find that HCF by Euclid's algorithm (or by prime factors).\n" +
        "- The answer must be **larger** than every remainder; check it.\n" +
        "- End with a sentence: \"the required number is ...\".",
      formula: {
        label: "Required number",
        latex: "\\text{HCF}(x - r_1,\\ y - r_2)",
      },
      authoredExample: {
        prompt: "Find the largest number that divides 398 and 436 leaving remainders 7 and 11 respectively.",
        steps: [
          "The number divides \\(398 - 7 = 391\\) and \\(436 - 11 = 425\\) exactly.",
          "\\(425 = 391 \\times 1 + 34\\)",
          "\\(391 = 34 \\times 11 + 17\\)",
          "\\(34 = 17 \\times 2 + 0\\), so HCF \\(= 17\\), which is larger than 7 and 11.",
        ],
        answer: "The required number is 17",
      },
      selfCheckExample: {
        prompt: "Find the largest number that divides 70 and 125 leaving remainders 5 and 8 respectively.",
        steps: [
          "Take the remainders away: 65 and 117.",
          "\\(117 = 65 \\times 1 + 52\\), \\(65 = 52 \\times 1 + 13\\), \\(52 = 13 \\times 4 + 0\\).",
        ],
        answer: "13",
      },
      practiceSet: [
        { prompt: "Find the largest number that divides 62 and 132 leaving remainder 2 in each case.", answer: "HCF of 60 and 130 is 10" },
        { prompt: "Find the largest number that divides 615 and 963 leaving remainder 6 in each case.", answer: "HCF of 609 and 957: \\(957 = 609 + 348\\), \\(609 = 348 + 261\\), \\(348 = 261 + 87\\), \\(261 = 87 \\times 3\\): 87" },
      ],
      pyqExampleId: "08326a8b-62ac-46e2-bb6d-93ac9a48bfd0",
      traps: [
        {
          title: "Not taking the remainders away",
          body: "The HCF of the given numbers themselves is not the answer. Subtract each remainder first, then find the HCF.",
        },
        {
          title: "An answer smaller than a remainder",
          body: "A divisor cannot leave a remainder as big as itself. If your answer is not larger than every remainder, look for a slip.",
        },
      ],
    },
  ],
};
