import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_AP_NTH_NOTE: SubtopicNote = {
  subtopicName: "nth Term of an AP",
  title: "The nth Term: Any Term, Its Position, and Two-Term Problems",
  oneLineDefinition:
    "The nth term of an AP with first term a and common difference d is a + (n − 1)d, which finds any term, the position of a number, or a and d from two known terms.",
  whyItMatters:
    "11 questions, from every paper of 2024 to 2026. Eight were Section A MCQs: a given term, the gap between two terms, the first term, which term is a number, and the number of terms. Three were Section B written answers: which term is zero when two terms are given (2024), the AP from its 5th and 9th terms (2025), and the number of terms of an AP that ends at 174 (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmap-any-term",
      name: "Finding a given term",
      intuition:
        "From the first term to the nth term you make n − 1 equal jumps of size d. The first term is already in place, so the 20th term is the first term plus 19 jumps, not 20.",
      definition:
        "- \\(a_n = a + (n - 1)d\\), where \\(a\\) is the first term and \\(d\\) the common difference.\n" +
        "- Write \\(a\\) and \\(d\\) first, then the formula, then put in the numbers.\n" +
        "- **Gap between two terms:** \\(a_m - a_k = (m - k)d\\). You need neither term itself.\n" +
        "- **Going back to the first term:** \\(a = a_n - (n - 1)d\\).\n" +
        "- **Surd terms:** write every term as a multiple of one surd first, for example \\(\\sqrt{20} = 2\\sqrt{5}\\).",
      formula: {
        label: "nth term",
        latex: "a_n = a + (n - 1)d",
        symbols: [
          { symbol: "\\(a\\)", meaning: "first term" },
          { symbol: "\\(d\\)", meaning: "common difference" },
          { symbol: "\\(n\\)", meaning: "position of the term" },
        ],
      },
      authoredExample: {
        prompt: "Find the 17th term of the AP \\(9, 5, 1, \\ldots\\)",
        steps: [
          "\\(a = 9\\), \\(d = 5 - 9 = -4\\), \\(n = 17\\).",
          "\\(a_n = a + (n - 1)d\\)",
          "\\(a_{17} = 9 + 16 \\times (-4) = 9 - 64\\)",
        ],
        answer: "\\(a_{17} = -55\\)",
      },
      selfCheckExample: {
        prompt: "For the AP \\(2, 9, 16, \\ldots\\), find \\(a_{30} - a_{18}\\).",
        steps: [
          "\\(d = 7\\).",
          "\\(a_{30} - a_{18} = (30 - 18)d = 12 \\times 7\\)",
        ],
        answer: "\\(84\\)",
      },
      practiceSet: [
        { prompt: "The 8th term of an AP is 30 and its common difference is 3. Find its first term.", answer: "\\(a = 30 - 7 \\times 3 = 9\\)" },
        { prompt: "Find the next term of the AP \\(\\sqrt{5}, \\sqrt{20}, \\sqrt{45}, \\ldots\\)", answer: "The terms are \\(\\sqrt{5}, 2\\sqrt{5}, 3\\sqrt{5}\\), so the next is \\(4\\sqrt{5} = \\sqrt{80}\\)" },
        { prompt: "Find the 12th term of the AP \\(-\\dfrac{3}{2}, 1, \\dfrac{7}{2}, \\ldots\\)", answer: "\\(d = \\dfrac{5}{2}\\), so \\(a_{12} = -\\dfrac{3}{2} + 11 \\times \\dfrac{5}{2} = 26\\)" },
      ],
      pyqExampleId: "cc4c5eb5-fb09-42f4-8adf-e9600af29060",
      traps: [
        {
          title: "Writing a + nd",
          body: "The 20th term of \\(4, 7, 10, \\ldots\\) is \\(4 + 19 \\times 3 = 61\\). Using \\(4 + 20 \\times 3 = 64\\) adds one jump too many, and that wrong value is often an option.",
        },
        {
          title: "Adding under the root sign",
          body: "For \\(\\sqrt{2}, \\sqrt{8}, \\sqrt{18}, \\ldots\\) write \\(\\sqrt{2}, 2\\sqrt{2}, 3\\sqrt{2}\\). The next term is \\(4\\sqrt{2} = \\sqrt{32}\\). Guessing a pattern in the numbers under the root goes wrong.",
        },
        {
          title: "Losing the minus of a negative first term",
          body: "For \\(-6, -2, 2, \\ldots\\) the common difference is \\(-2 - (-6) = 4\\), not \\(-8\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmap-which-term",
      name: "Which term is a number, and how many terms",
      intuition:
        "Now the value is known and its position is not. Set a + (n − 1)d equal to the number and solve for n. For a list that stops, the last term's position is the number of terms.",
      definition:
        "- **Which term is \\(x\\)?** Solve \\(a + (n - 1)d = x\\) for \\(n\\).\n" +
        "- **How many terms?** Put the last term \\(l\\) in place of \\(a_n\\): \\(a + (n - 1)d = l\\).\n" +
        "- \\(n\\) must be a **natural number**. If it comes out as a fraction or a negative number, \\(x\\) is not a term.\n" +
        "- End a written answer with one sentence that names the term or the count.",
      formula: {
        label: "Number of terms",
        latex: "n = \\dfrac{l - a}{d} + 1",
      },
      authoredExample: {
        prompt: "How many terms are there in the AP \\(7, 12, 17, \\ldots, 152\\)?",
        steps: [
          "\\(a = 7\\), \\(d = 5\\), \\(l = 152\\).",
          "\\(7 + (n - 1) \\times 5 = 152\\)",
          "\\((n - 1) \\times 5 = 145\\), so \\(n - 1 = 29\\).",
          "\\(n = 30\\)",
        ],
        answer: "30 terms",
      },
      selfCheckExample: {
        prompt: "Which term of the AP \\(72, 67, 62, \\ldots\\) is 7?",
        steps: [
          "\\(a = 72\\), \\(d = -5\\): \\(72 + (n - 1)(-5) = 7\\).",
          "\\((n - 1)(-5) = -65\\), so \\(n - 1 = 13\\).",
        ],
        answer: "7 is the 14th term",
      },
      practiceSet: [
        { prompt: "Is 100 a term of the AP \\(3, 8, 13, \\ldots\\)?", answer: "\\(5(n - 1) = 97\\) gives \\(n - 1 = 19.4\\), not a whole number, so No" },
        { prompt: "How many two-digit numbers are divisible by 6?", answer: "\\(12, 18, \\ldots, 96\\): \\(12 + 6(n - 1) = 96\\) gives \\(n = 15\\)" },
      ],
      pyqExampleId: "82b7adf1-209f-4389-8aa5-77952080bb4c",
      traps: [
        {
          title: "Forgetting to add 1",
          body: "From \\(n - 1 = 29\\) the count is 30. Writing 29 leaves out the first term.",
        },
        {
          title: "Rounding n",
          body: "If n comes out as 20.4, the number is not a term of the AP. Say so; never round n to the nearest whole number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmap-two-terms",
      name: "Two terms known: find a and d",
      intuition:
        "Each known term gives one equation in a and d. Take one equation from the other: a cancels and d is left alone. Then any one equation gives a.",
      definition:
        "- Write each given term as \\(a + (n - 1)d\\). You get two equations.\n" +
        "- Subtract them: \\(a\\) cancels, leaving \\((m - k)d\\) equal to the difference of the two terms.\n" +
        "- Put \\(d\\) back into either equation to find \\(a\\).\n" +
        "- Then finish what is asked: write the AP, find a term, or find which term is zero.",
      formula: {
        label: "Gap between two terms",
        latex: "a_m - a_k = (m - k)d",
      },
      authoredExample: {
        prompt: "The 4th term of an AP is 17 and its 10th term is 47. Find the AP.",
        steps: [
          "\\(a + 3d = 17\\) and \\(a + 9d = 47\\).",
          "Subtracting, \\(6d = 30\\), so \\(d = 5\\).",
          "\\(a = 17 - 3 \\times 5 = 2\\).",
          "Check: \\(a_{10} = 2 + 9 \\times 5 = 47\\).",
        ],
        answer: "The AP is \\(2, 7, 12, 17, \\ldots\\)",
      },
      selfCheckExample: {
        prompt: "The 2nd term of an AP is 20 and its 7th term is \\(-5\\). Which term is zero?",
        steps: [
          "\\(a + d = 20\\) and \\(a + 6d = -5\\). Subtracting, \\(5d = -25\\), so \\(d = -5\\) and \\(a = 25\\).",
          "\\(25 + (n - 1)(-5) = 0\\) gives \\(n - 1 = 5\\).",
        ],
        answer: "The 6th term is zero",
      },
      practiceSet: [
        { prompt: "The 3rd term of an AP is 11 and its 8th term is 36. Find the common difference.", answer: "\\(5d = 25\\), so \\(d = 5\\)" },
        { prompt: "The first term of an AP is 4 and its 11th term is 64. Find its 20th term.", answer: "\\(10d = 60\\), \\(d = 6\\), so \\(a_{20} = 4 + 19 \\times 6 = 118\\)" },
      ],
      pyqExampleId: "888e3e44-f6a5-4341-aa9c-3224fecb97e2",
      traps: [
        {
          title: "Counting the steps wrongly",
          body: "From the 4th term to the 10th term is \\(10 - 4 = 6\\) steps of d, not 7. Count the jumps between the terms, not the terms.",
        },
        {
          title: "Stopping at a and d",
          body: "If the question asks for the AP, write its first three or four terms. If it asks which term is zero, solve for n. Finding a and d alone is only part of the answer.",
        },
      ],
    },
  ],
};
