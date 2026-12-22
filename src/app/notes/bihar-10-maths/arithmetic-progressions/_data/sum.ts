import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_AP_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum of First n Terms of an AP",
  title: "The Sum of n Terms, Working Back from a Sum, and Sₙ as a Rule",
  oneLineDefinition:
    "Add n terms of an AP with Sₙ = n/2 [2a + (n − 1)d], or with n/2 (a + l) if you know the last term l; going the other way, the nth term is Sₙ − Sₙ₋₁.",
  whyItMatters:
    "11 questions, from every paper of 2024 to 2026. Eight were Section A MCQs: the sum of a given number of terms, how many terms make a given sum, the sum of the first n natural numbers, and d or the nth term when the sum is given as a rule in n (2024, 2025 and 2026). Three were Section B written answers: the sum of 22 terms from d and the last term (2024), the 20th term from a known sum (2024), and the sum 3 + 11 + 19 + … + 67 (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmap-sum",
      name: "The two sum formulas",
      intuition:
        "Write the sum forwards and then backwards under it. Each pair, one from each row, adds up to the first term plus the last term. There are n such pairs, and every term has been counted twice, so halve the total.",
      definition:
        "- \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\) when you know \\(a\\), \\(d\\) and \\(n\\).\n" +
        "- \\(S_n = \\dfrac{n}{2}(a + l)\\) when you know the last term \\(l\\).\n" +
        "- For a sum written out as \\(a + \\cdots + l\\), first find \\(n\\) from \\(l = a + (n - 1)d\\).\n" +
        "- \\(1 + 2 + 3 + \\cdots + n = \\dfrac{n(n + 1)}{2}\\).\n" +
        "- The whole numbers from \\(p\\) to \\(q\\) are \\(q - p + 1\\) terms.",
      formula: {
        label: "Sum of n terms",
        latex: "S_n = \\dfrac{n}{2}[2a + (n - 1)d] = \\dfrac{n}{2}(a + l)",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of terms" },
          { symbol: "\\(a\\)", meaning: "first term" },
          { symbol: "\\(l\\)", meaning: "last term" },
        ],
      },
      authoredExample: {
        prompt: "Find the sum \\(5 + 12 + 19 + \\cdots + 82\\).",
        steps: [
          "\\(a = 5\\), \\(d = 7\\), \\(l = 82\\).",
          "Number of terms: \\(5 + (n - 1) \\times 7 = 82\\), so \\(n - 1 = 11\\) and \\(n = 12\\).",
          "\\(S_{12} = \\dfrac{12}{2}(5 + 82) = 6 \\times 87\\)",
        ],
        answer: "\\(522\\)",
      },
      selfCheckExample: {
        prompt: "Find the sum of the first 15 terms of the AP \\(4, 10, 16, \\ldots\\)",
        steps: [
          "\\(a = 4\\), \\(d = 6\\), \\(n = 15\\).",
          "\\(S_{15} = \\dfrac{15}{2}[2 \\times 4 + 14 \\times 6] = \\dfrac{15}{2} \\times 92\\)",
        ],
        answer: "\\(690\\)",
      },
      practiceSet: [
        { prompt: "Find the sum of the first 40 natural numbers.", answer: "\\(\\dfrac{40 \\times 41}{2} = 820\\)" },
        { prompt: "Find \\(21 + 22 + 23 + \\cdots + 60\\).", answer: "40 terms, so \\(\\dfrac{40}{2}(21 + 60) = 1620\\)" },
        { prompt: "An AP has 16 terms, its first term is 3 and its last term is 93. Find the sum of its terms.", answer: "\\(\\dfrac{16}{2}(3 + 93) = 768\\)" },
      ],
      pyqExampleId: "a65cb0ed-cc87-46f7-ab38-b5c67d09f511",
      traps: [
        {
          title: "Using the last term as n",
          body: "In \\(2 + 6 + 10 + \\cdots + 42\\) the number of terms is 11, found from \\(2 + 4(n - 1) = 42\\). It is not 42, and it is not 10.",
        },
        {
          title: "Miscounting the numbers from p to q",
          body: "From 30 to 70 there are \\(70 - 30 + 1 = 41\\) numbers, not 40. Both ends are counted.",
        },
        {
          title: "Writing nd inside the bracket",
          body: "The bracket is \\(2a + (n - 1)d\\). Using \\(2a + nd\\) adds one d too many and gives a sum that is too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmap-from-sum",
      name: "Working back from a known sum",
      intuition:
        "When the sum is given, put it into the formula and the unknown becomes the thing you solve for. If d is unknown, the equation is simple. If n is unknown, it becomes a quadratic, and only a natural-number root counts.",
      definition:
        "- Set \\(\\dfrac{n}{2}[2a + (n - 1)d]\\) equal to the given sum.\n" +
        "- **Unknown d:** a linear equation; solve it in one or two lines.\n" +
        "- **Unknown n:** a quadratic; factorise it and keep only the root that is a natural number.\n" +
        "- Then answer what is asked, such as a term or the number of terms.",
      formula: {
        label: "Sum equation",
        latex: "\\dfrac{n}{2}[2a + (n - 1)d] = S_n",
      },
      authoredExample: {
        prompt: "How many terms of the AP \\(5, 9, 13, \\ldots\\) make a sum of 275?",
        steps: [
          "\\(a = 5\\), \\(d = 4\\): \\(\\dfrac{n}{2}[10 + 4(n - 1)] = 275\\).",
          "\\(\\dfrac{n}{2}(4n + 6) = n(2n + 3) = 275\\), so \\(2n^2 + 3n - 275 = 0\\).",
          "\\((n - 11)(2n + 25) = 0\\), so \\(n = 11\\) or \\(n = -12.5\\).",
          "A number of terms cannot be negative or a fraction.",
        ],
        answer: "11 terms",
      },
      selfCheckExample: {
        prompt: "The sum of the first 10 terms of an AP is 245 and its first term is 2. Find the common difference.",
        steps: [
          "\\(\\dfrac{10}{2}[2 \\times 2 + 9d] = 245\\)",
          "\\(5(4 + 9d) = 245\\), so \\(4 + 9d = 49\\).",
        ],
        answer: "\\(d = 5\\)",
      },
      practiceSet: [
        { prompt: "How many terms of the AP \\(2, 4, 6, \\ldots\\) make a sum of 110?", answer: "\\(n(n + 1) = 110\\), so \\(n = 10\\)" },
        { prompt: "The sum of the first 8 terms of an AP is 140 and its common difference is 3. Find its first term.", answer: "\\(4(2a + 21) = 140\\), so \\(2a = 14\\) and \\(a = 7\\)" },
      ],
      pyqExampleId: "00920b72-e38c-4114-ae9d-30ea566f3094",
      traps: [
        {
          title: "Keeping the wrong root",
          body: "From \\((n - 9)(n + 12) = 0\\) the answer is \\(n = 9\\). A count of terms is never negative, so drop \\(-12\\) and say why.",
        },
        {
          title: "Halving only part of the bracket",
          body: "\\(\\dfrac{n}{2}\\) multiplies the whole of \\([2a + (n - 1)d]\\). Halving only \\(2a\\) gives the wrong equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmap-sn-rule",
      name: "When the sum is given as a rule in n",
      intuition:
        "If you know the sum of n terms and the sum of n − 1 terms, the difference is just the nth term. The sum of one term is the first term itself.",
      definition:
        "- \\(a_1 = S_1\\).\n" +
        "- \\(a_n = S_n - S_{n-1}\\) for \\(n \\ge 2\\).\n" +
        "- \\(d = a_2 - a_1\\), where \\(a_2 = S_2 - S_1\\).\n" +
        "- To find \\(S_{n-1}\\), put \\((n - 1)\\) in place of every \\(n\\) and expand with care.\n" +
        "- A rule such as \\(pn^2 + qn\\) (no number on its own) comes from an AP with \\(d = 2p\\). A rule with a constant term, such as \\(n^2 + 1\\), does not: its terms 2, 3, 5 have unequal differences.",
      formula: {
        label: "nth term from the sum",
        latex: "a_n = S_n - S_{n-1}",
      },
      authoredExample: {
        prompt: "The sum of the first \\(n\\) terms of an AP is \\(4n^2 + 3n\\). Find its nth term and its common difference.",
        steps: [
          "\\(S_{n-1} = 4(n - 1)^2 + 3(n - 1) = 4n^2 - 5n + 1\\)",
          "\\(a_n = (4n^2 + 3n) - (4n^2 - 5n + 1) = 8n - 1\\)",
          "\\(a_1 = 7\\) and \\(a_2 = 15\\), so \\(d = 8\\). Check: \\(S_1 = 4 + 3 = 7\\).",
        ],
        answer: "\\(a_n = 8n - 1\\), \\(d = 8\\)",
      },
      selfCheckExample: {
        prompt: "The sum of the first \\(n\\) terms of an AP is \\(2n^2 + 5n\\). Find its first term and its 4th term.",
        steps: [
          "\\(a_1 = S_1 = 2 + 5 = 7\\)",
          "\\(a_4 = S_4 - S_3 = (32 + 20) - (18 + 15) = 52 - 33\\)",
        ],
        answer: "\\(a_1 = 7\\), \\(a_4 = 19\\)",
      },
      practiceSet: [
        { prompt: "The sum of the first \\(n\\) terms of an AP is \\(n^2 + 4n\\). Find its common difference.", answer: "\\(S_1 = 5\\), \\(S_2 = 12\\), so \\(a_2 = 7\\) and \\(d = 2\\)" },
        { prompt: "The sum of the first \\(n\\) terms of an AP is \\(8n - 2n^2\\). Find its 3rd term.", answer: "\\(S_3 - S_2 = 6 - 8 = -2\\)" },
      ],
      pyqExampleId: "65c36f2d-ee05-4974-afa2-41aebf43c552",
      traps: [
        {
          title: "Taking the sum for the term",
          body: "If \\(S_n = 4n^2 + 3n\\), then \\(S_5 = 115\\) is the total of five terms. The 5th term alone is \\(S_5 - S_4 = 115 - 76 = 39\\).",
        },
        {
          title: "Expanding the square carelessly",
          body: "\\((n - 1)^2 = n^2 - 2n + 1\\), not \\(n^2 - 1\\). A slip here changes every term you find.",
        },
        {
          title: "Not choosing \"none of these\"",
          body: "When your worked answer is not among the first three options, check it once. If it still does not match, \"none of these\" is the answer.",
        },
      ],
    },
  ],
};
