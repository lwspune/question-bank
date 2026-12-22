import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_AP_TERMS_NOTE: SubtopicNote = {
  subtopicName: "nth Term of an AP",
  title: "The General Term: Finding Any Term of an AP",
  oneLineDefinition:
    "In an AP with first term a and common difference d, the nth term is a + (n − 1)d, so any term, or the position of any number, can be found without listing the terms.",
  whyItMatters:
    "11 questions, the biggest page of the chapter, asked every year from 2023 to 2026. Five were 2-mark written answers and six were one-mark parts (MCQs, blanks and the formula in one sentence). The board repeats itself here: one 10th-term question came in 2023 and again in 2025, one 11th-term MCQ in 2023 and 2024, and an AP ending at 205 was a blank in 2024 and a written question in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmap-find-term",
      name: "Finding a given term",
      intuition:
        "To walk from the first term to the nth term you take n − 1 steps, each of size d. The first term is already counted, so the 10th term is the first term plus 9 steps.",
      definition:
        "- \\(a_n = a + (n - 1)d\\), where \\(a\\) is the first term and \\(d\\) the common difference.\n" +
        "- \\(a_n\\) is also called the **general term** of the AP.\n" +
        "- **Steps:** write \\(a\\), find \\(d = a_2 - a_1\\), write the formula, put in \\(n\\), simplify.\n" +
        "- Keep \\((n - 1)d\\) in a bracket until the end when d is negative or a fraction.",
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
        prompt: "Find the 14th term of the AP \\(6, 3, 0, \\ldots\\)",
        steps: [
          "\\(a = 6\\), \\(d = 3 - 6 = -3\\), \\(n = 14\\).",
          "\\(a_n = a + (n - 1)d\\)",
          "\\(a_{14} = 6 + 13 \\times (-3) = 6 - 39\\)",
        ],
        answer: "\\(a_{14} = -33\\)",
      },
      selfCheckExample: {
        prompt: "Find the 9th term of the AP \\(\\dfrac{1}{3}, 1, \\dfrac{5}{3}, \\ldots\\)",
        steps: [
          "\\(a = \\dfrac{1}{3}\\), \\(d = 1 - \\dfrac{1}{3} = \\dfrac{2}{3}\\).",
          "\\(a_9 = \\dfrac{1}{3} + 8 \\times \\dfrac{2}{3} = \\dfrac{1}{3} + \\dfrac{16}{3}\\)",
        ],
        answer: "\\(\\dfrac{17}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find the 20th term of \\(3, 11, 19, \\ldots\\)", answer: "\\(3 + 19 \\times 8 = 155\\)" },
        { prompt: "An AP has first term \\(-9\\) and common difference 4. Find its 6th term.", answer: "\\(-9 + 5 \\times 4 = 11\\)" },
        { prompt: "Write the nth term of \\(5, 9, 13, \\ldots\\)", answer: "\\(a_n = 5 + (n - 1)4 = 4n + 1\\)" },
      ],
      pyqExampleId: "944dee6d-196a-4f7e-a469-f27621ead2c3",
      traps: [
        {
          title: "Writing nd instead of (n − 1)d",
          body: "The 16th term is \\(a + 15d\\). Writing \\(a + 16d\\) adds one step too many, and that wrong value is often one of the MCQ options.",
        },
        {
          title: "Getting d wrong from a negative first term",
          body: "For \\(-5, -\\dfrac{5}{2}, 0, \\ldots\\) the common difference is \\(-\\dfrac{5}{2} - (-5) = \\dfrac{5}{2}\\). Losing the minus of the first term gives a wrong d and a wrong term.",
        },
        {
          title: "No formula written in a 2-mark answer",
          body: "Write a, d and the formula \\(a_n = a + (n - 1)d\\) before the numbers. An answer that shows only the final number can lose a mark even when it is right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmap-which-term",
      name: "Which term is a given number, and how many terms",
      intuition:
        "Here the term is known and its position is not. Put the number equal to a + (n − 1)d and solve for n. The last term of a finite AP works the same way: its position is the number of terms.",
      definition:
        "- **Which term is \\(x\\)?** Solve \\(a + (n - 1)d = x\\) for \\(n\\).\n" +
        "- **How many terms?** Put the last term \\(l\\) in place of \\(a_n\\): \\(a + (n - 1)d = l\\).\n" +
        "- \\(n\\) must be a **natural number** (1, 2, 3, ...). If it comes out a fraction or negative, \\(x\\) is not a term of the AP.\n" +
        "- Finish with a sentence: \"so \\(x\\) is the ... th term\".",
      formula: {
        label: "Position of a term",
        latex: "n = \\frac{a_n - a}{d} + 1",
      },
      authoredExample: {
        prompt: "Which term of the AP \\(5, 9, 13, \\ldots\\) is 101?",
        steps: [
          "\\(a = 5\\), \\(d = 4\\), \\(a_n = 101\\).",
          "\\(5 + (n - 1) \\times 4 = 101\\)",
          "\\((n - 1) \\times 4 = 96\\), so \\(n - 1 = 24\\).",
          "\\(n = 25\\)",
        ],
        answer: "101 is the 25th term",
      },
      selfCheckExample: {
        prompt: "Is 60 a term of the AP \\(4, 9, 14, \\ldots\\)?",
        steps: [
          "\\(a = 4\\), \\(d = 5\\): \\(4 + (n - 1) \\times 5 = 60\\).",
          "\\((n - 1) \\times 5 = 56\\), so \\(n - 1 = 11.2\\).",
          "\\(n = 12.2\\) is not a natural number.",
        ],
        answer: "No, 60 is not a term",
      },
      practiceSet: [
        { prompt: "How many terms are there in the AP \\(10, 13, 16, \\ldots, 82\\)?", answer: "\\(10 + (n - 1)3 = 82\\) gives \\(n - 1 = 24\\), so 25 terms" },
        { prompt: "Which term of the AP \\(50, 46, 42, \\ldots\\) is 2?", answer: "\\((n - 1)(-4) = -48\\), \\(n - 1 = 12\\): the 13th term" },
      ],
      pyqExampleId: "6844e6c4-4923-4029-91c2-eee8e58b9dda",
      traps: [
        {
          title: "Stopping at n − 1",
          body: "From \\((n - 1) \\times 4 = 96\\) you get \\(n - 1 = 24\\), so \\(n = 25\\). Writing 24 as the answer forgets the first term.",
        },
        {
          title: "Losing the sign in a falling AP",
          body: "For \\(30, 26, 22, \\ldots\\) and the term \\(-6\\): \\((n - 1)(-4) = -36\\). Divide by \\(-4\\), not 4, to get \\(n - 1 = 9\\) and \\(n = 10\\).",
        },
        {
          title: "Accepting a fraction for n",
          body: "If n comes out as 12.2 or as a negative number, the given number is not a term. Say so in words; never round n.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmap-count-numbers",
      name: "Counting numbers with a property",
      intuition:
        "Numbers that share a property, such as all two-digit numbers that leave the same remainder, often sit at equal gaps. List the first few and the last one, and you have an AP whose number of terms is the count.",
      definition:
        "- Write the **first** and the **last** number in the range that has the property.\n" +
        "- The gap between them is the common difference \\(d\\).\n" +
        "- Solve \\(a + (n - 1)d = l\\) for \\(n\\): that is the count.\n" +
        "- \"Two-digit\" means 10 to 99; \"three-digit\" means 100 to 999. \"Between 20 and 100\" leaves out 20 and 100.",
      formula: {
        label: "Number of terms",
        latex: "l = a + (n - 1)d",
      },
      authoredExample: {
        prompt: "How many two-digit numbers leave a remainder of 1 when divided by 4?",
        steps: [
          "The numbers are \\(13, 17, 21, \\ldots, 97\\): an AP with \\(a = 13\\), \\(d = 4\\), \\(l = 97\\).",
          "\\(13 + (n - 1) \\times 4 = 97\\)",
          "\\((n - 1) \\times 4 = 84\\), so \\(n - 1 = 21\\) and \\(n = 22\\).",
        ],
        answer: "22 numbers",
      },
      selfCheckExample: {
        prompt: "How many odd numbers lie between 20 and 100?",
        steps: [
          "The odd numbers are \\(21, 23, \\ldots, 99\\): \\(a = 21\\), \\(d = 2\\), \\(l = 99\\).",
          "\\(21 + (n - 1) \\times 2 = 99\\), so \\(n - 1 = 39\\).",
        ],
        answer: "40 odd numbers",
      },
      practiceSet: [
        { prompt: "How many terms of the AP \\(3, 7, 11, \\ldots\\) are less than 100?", answer: "The largest such term is 99: \\(3 + (n - 1)4 = 99\\) gives 25 terms" },
        { prompt: "The first row of a hall has 20 seats, and each row has 2 seats more than the row in front. Which row has 50 seats?", answer: "\\(20 + (n - 1)2 = 50\\) gives \\(n = 16\\): the 16th row" },
      ],
      pyqExampleId: "39aaedce-ecec-4657-9a98-c82cfe1df3d7",
      traps: [
        {
          title: "Guessing the first or last number",
          body: "Find the first number in the range that really has the property. The first two-digit multiple of 7 is 14, not 10, and the last is 98, not 99.",
        },
        {
          title: "Taking the ends of \"between\"",
          body: "\"Between 20 and 100\" means 21 to 99. Include 20 or 100 only when the question says \"from 20 to 100\".",
        },
      ],
    },
  ],
};
