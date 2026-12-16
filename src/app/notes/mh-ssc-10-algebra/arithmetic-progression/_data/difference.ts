import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_AP_DIFFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Common Difference of an A.P.",
  title: "First Term, Common Difference and Writing an A.P.",
  oneLineDefinition:
    "In an A.P. the first term is a = t1 and the common difference is d = t2 − t1; once a and d are known, the A.P. is a, a + d, a + 2d, a + 3d and so on.",
  whyItMatters:
    "21 questions, one of them from a board paper: the 2019 MCQ asked for the common difference of 2, −2, −6, −10. The rest come from Practice Sets 3.1 and 3.2 and the solved examples: read a and d from a list, fill the boxes of an activity, and write the first four terms from a and d.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaap-find-a-d",
      name: "First term and common difference from a list",
      intuition:
        "The first term is simply the number written first. The common difference is any term minus the term just before it.",
      definition:
        "- **First term:** \\(a = t_1\\), the term written first.\n" +
        "- **Common difference:** \\(d = t_2 - t_1\\); check it with \\(t_3 - t_2\\).\n" +
        "- In a box activity, fill each box with the term its label names, even when the book prints the labels out of order (\\(t_3, t_2, t_4, t_1\\)).\n" +
        "- With fractions, subtract over a common denominator and simplify: \\(\\dfrac{3}{4} - \\dfrac{1}{4} = \\dfrac{2}{4} = \\dfrac{1}{2}\\).",
      formula: {
        label: "First term and common difference",
        latex: "a = t_1, \\qquad d = t_2 - t_1 = t_3 - t_2",
      },
      authoredExample: {
        prompt: "Find the first term and the common difference of the A.P. \\(-15, -11, -7, -3, \\ldots\\)",
        steps: [
          "\\(a = t_1 = -15\\)",
          "\\(d = t_2 - t_1 = -11 - (-15) = 4\\)",
          "Check: \\(t_3 - t_2 = -7 - (-11) = 4\\)",
        ],
        answer: "\\(a = -15\\), \\(d = 4\\)",
      },
      selfCheckExample: {
        prompt: "Complete the boxes for the A.P. \\(2.4, 2.1, 1.8, 1.5, \\ldots\\): \\(t_1 = \\square\\), \\(t_2 = \\square\\), \\(t_3 = \\square\\), \\(a = \\square\\), \\(d = \\square\\)",
        steps: [
          "\\(t_1 = 2.4\\), \\(t_2 = 2.1\\), \\(t_3 = 1.8\\)",
          "\\(a = t_1 = 2.4\\) and \\(d = t_2 - t_1 = 2.1 - 2.4 = -0.3\\)",
        ],
        answer: "\\(a = 2.4\\), \\(d = -0.3\\)",
      },
      practiceSet: [
        { prompt: "Find \\(a\\) and \\(d\\) for \\(\\dfrac{2}{3}, 1, \\dfrac{4}{3}, \\dfrac{5}{3}, \\ldots\\)", answer: "\\(a = \\dfrac{2}{3}\\), \\(d = \\dfrac{1}{3}\\)" },
        { prompt: "Find \\(a\\) and \\(d\\) for \\(205, 197, 189, 181, \\ldots\\)", answer: "\\(a = 205\\), \\(d = -8\\)" },
        { prompt: "Find \\(a\\) and \\(d\\) for \\(-0.8, -0.2, 0.4, 1, \\ldots\\)", answer: "\\(a = -0.8\\), \\(d = 0.6\\)" },
      ],
      pyqExampleId: "816fb207-d833-49fe-8f0c-d168422ca428",
      traps: [
        {
          title: "First term minus second term",
          body: "For \\(5, 1, -3, -7, \\ldots\\) the common difference is \\(1 - 5 = -4\\). Writing \\(5 - 1 = 4\\) gives the wrong sign; the board asked for this very list in 2024 and 2026.",
        },
        {
          title: "Filling boxes in your own order",
          body: "When the book prints \\(t_3, t_2, t_4, t_1\\) in that order (Practice Set 3.2), the box marked \\(t_3\\) takes the third term, not the first number written.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-write-ap",
      name: "Writing an A.P. from a and d",
      intuition:
        "Start at a and keep adding d. Each new term is the term before it plus d.",
      definition:
        "- The A.P. with first term \\(a\\) and common difference \\(d\\) is \\(a, (a + d), (a + 2d), (a + 3d), \\ldots\\)\n" +
        "- Work term by term: \\(t_1 = a\\), \\(t_2 = t_1 + d\\), \\(t_3 = t_2 + d\\), \\(t_4 = t_3 + d\\).\n" +
        "- A negative \\(d\\) is **added** as a negative number: with \\(d = -5\\), \\(8 + (-5) = 3\\).\n" +
        "- With \\(d = 0\\) every term equals \\(a\\).\n" +
        "- Multiplying by a fixed number each time makes a geometric progression, not an A.P.",
      formula: {
        label: "Terms from a and d",
        latex: "a,\\; a + d,\\; a + 2d,\\; a + 3d,\\; \\ldots",
      },
      authoredExample: {
        prompt: "Write the first four terms of the A.P. with \\(a = -4\\) and \\(d = \\dfrac{3}{2}\\).",
        steps: [
          "\\(t_1 = -4\\)",
          "\\(t_2 = -4 + \\dfrac{3}{2} = -\\dfrac{5}{2}\\)",
          "\\(t_3 = -\\dfrac{5}{2} + \\dfrac{3}{2} = -1\\)",
          "\\(t_4 = -1 + \\dfrac{3}{2} = \\dfrac{1}{2}\\)",
        ],
        answer: "\\(-4, -\\dfrac{5}{2}, -1, \\dfrac{1}{2}, \\ldots\\)",
      },
      selfCheckExample: {
        prompt: "Which list gives the first four terms of an A.P. with first term 3 and common difference \\(-3\\)? (A) \\(3, 0, -3, -6\\) (B) \\(3, -9, 27, -81\\) (C) \\(3, 6, 9, 12\\) (D) \\(3, 0, 3, 0\\)",
        steps: [
          "\\(t_2 = 3 + (-3) = 0\\), \\(t_3 = 0 + (-3) = -3\\), \\(t_4 = -3 + (-3) = -6\\)",
          "(B) multiplies by \\(-3\\) and (C) adds 3, so neither is this A.P.",
        ],
        answer: "(A) \\(3, 0, -3, -6\\)",
      },
      practiceSet: [
        { prompt: "The first two terms of an A.P. are 11 and 8. Write the next two terms.", answer: "\\(d = -3\\): 5 and 2" },
        { prompt: "An A.P. has \\(a = 50\\) and \\(d = -12\\). Write its fourth term without writing the others.", answer: "\\(t_4 = a + 3d = 50 - 36 = 14\\)" },
        { prompt: "Write the A.P. whose first term is 0.25 and each term is 0.5 more than the term before it.", answer: "\\(0.25, 0.75, 1.25, 1.75, \\ldots\\)" },
      ],
      pyqExampleId: "0f89672a-cba6-4f73-a69b-6d669ac5458f",
      traps: [
        {
          title: "Multiplying instead of adding",
          body: "With \\(a = -2\\) and \\(d = -2\\) the terms are \\(-2, -4, -6, -8\\). The options \\(-2, 4, -8, 16\\) and \\(-2, -4, -8, -16\\) multiply instead of add (Problem Set 3 and the board's 2022 MCQ).",
        },
        {
          title: "Losing the sign of d",
          body: "With \\(a = -19\\) and \\(d = -4\\) the terms fall: \\(-19, -23, -27, -31\\). Writing \\(-15\\) as the second term adds 4 instead of \\(-4\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-d-from-terms",
      name: "Finding d from two terms",
      intuition:
        "Between the 4th term and the 9th term the A.P. takes 5 steps of d. So the gap between two terms is a whole number of d's, and the first term never enters.",
      definition:
        "- Going from \\(t_n\\) to \\(t_m\\) adds \\(d\\) exactly \\((m - n)\\) times, so \\(t_m - t_n = (m - n)d\\).\n" +
        "- The first term \\(a\\) is **not needed**: it cancels.\n" +
        "- 'The \\(m^{\\text{th}}\\) term is \\(k\\) more than the \\(n^{\\text{th}}\\) term' means \\(t_m - t_n = k\\).\n" +
        "- Count the **steps** (\\(m - n\\)), not the terms (\\(m - n + 1\\)).",
      formula: {
        label: "Gap between two terms",
        latex: "t_m - t_n = (m - n)d",
      },
      authoredExample: {
        prompt: "In an A.P. the \\(15^{\\text{th}}\\) term is 24 more than the \\(9^{\\text{th}}\\) term. Find the common difference.",
        steps: [
          "From \\(t_9\\) to \\(t_{15}\\) there are \\(15 - 9 = 6\\) steps of \\(d\\).",
          "\\(t_{15} - t_9 = 6d = 24\\)",
          "\\(d = 4\\)",
        ],
        answer: "\\(d = 4\\)",
      },
      selfCheckExample: {
        prompt: "For an A.P., \\(d = -2\\). Find \\(t_{30} - t_{22}\\).",
        steps: [
          "From \\(t_{22}\\) to \\(t_{30}\\) there are \\(30 - 22 = 8\\) steps.",
          "\\(t_{30} - t_{22} = 8d = 8 \\times (-2) = -16\\)",
        ],
        answer: "\\(-16\\)",
      },
      practiceSet: [
        { prompt: "In an A.P., \\(t_6 = 20\\) and \\(t_{10} = 32\\). Find \\(d\\).", answer: "\\(4d = 12\\), so \\(d = 3\\)" },
        { prompt: "For an A.P. with \\(d = -2.5\\), how much smaller is \\(t_{14}\\) than \\(t_6\\)?", answer: "\\(8 \\times 2.5 = 20\\) smaller" },
        { prompt: "In an A.P., \\(t_3 = 7\\) and \\(t_7 = 7\\). Find \\(d\\).", answer: "\\(4d = 0\\), so \\(d = 0\\)" },
      ],
      pyqExampleId: "51d0bf05-9646-40b4-8bc3-ff45b4285a00",
      traps: [
        {
          title: "Counting terms instead of steps",
          body: "From the 4th term to the 9th term there are \\(9 - 4 = 5\\) steps of \\(d\\), not 6. Count the gaps, not the terms.",
        },
        {
          title: "Looking for the first term",
          body: "\\(a\\) cancels in \\(t_m - t_n\\), so a question that gives no first term can still be answered in one line.",
        },
      ],
    },
  ],
};
