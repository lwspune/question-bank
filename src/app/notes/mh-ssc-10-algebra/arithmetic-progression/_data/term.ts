import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_AP_TERM_NOTE: SubtopicNote = {
  subtopicName: "nth Term of an A.P.",
  title: "The nth Term of an A.P.",
  oneLineDefinition:
    "The nth term of an A.P. with first term a and common difference d is tn = a + (n − 1)d; it gives any term, the position of a given number, the count of terms in a list, and a and d from two facts.",
  whyItMatters:
    "57 questions, thirty-three of them from board papers, and every board year from 2016 to 2026 asked something here. The 19th term of 7, 13, 19, 25 came in 2019, 2022, 2024 and 2025; counting the three-digit numbers divisible by 2 or by 5 came in 2017 and 2026; and the proof that the 29th term is twice the 19th when the 9th term is zero came in 2018 and 2022.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaap-first-terms",
      name: "First terms, a and d: the one-mark items",
      intuition:
        "Most one-mark items here need no long working: put n = 1, 2, 3 into a given rule, or add d to the first term.",
      definition:
        "- When the rule for \\(t_n\\) is given (such as \\(t_n = 4n + 1\\)), put \\(n = 1\\) for the first term, \\(n = 2\\) for the second, and so on.\n" +
        "- From \\(a\\) and \\(d\\): \\(t_2 = a + d\\), \\(t_3 = a + 2d\\).\n" +
        "- From a list: \\(a = t_1\\) and \\(d = t_2 - t_1\\).\n" +
        "- If \\(d = 0\\), every term equals \\(a\\), whatever \\(n\\) is.\n" +
        "- In a 'complete the activity' item, write every box; an empty box loses its mark.",
      formula: {
        label: "First few terms",
        latex: "t_1 = a, \\qquad t_2 = a + d, \\qquad t_3 = a + 2d",
      },
      authoredExample: {
        prompt: "Write the first three terms of the sequence whose \\(n^{\\text{th}}\\) term is \\(t_n = 5 - 2n\\).",
        steps: [
          "\\(t_1 = 5 - 2(1) = 3\\)",
          "\\(t_2 = 5 - 2(2) = 1\\)",
          "\\(t_3 = 5 - 2(3) = -1\\)",
        ],
        answer: "\\(3, 1, -1\\)",
      },
      selfCheckExample: {
        prompt: "Write the second and third terms of the A.P. whose first term is \\(-5\\) and common difference is 4.",
        steps: [
          "\\(t_2 = a + d = -5 + 4 = -1\\)",
          "\\(t_3 = t_2 + d = -1 + 4 = 3\\)",
        ],
        answer: "\\(-1\\) and 3",
      },
      practiceSet: [
        { prompt: "Find \\(a\\) and \\(d\\) for the A.P. \\(9, 2, -5, -12, \\ldots\\)", answer: "\\(a = 9\\), \\(d = -7\\)" },
        { prompt: "For an A.P., \\(a = -6.5\\) and \\(d = 0\\). Find \\(t_{40}\\).", answer: "\\(-6.5\\)" },
        { prompt: "Write the first four terms of the A.P. with \\(a = 12\\) and \\(d = -5\\).", answer: "\\(12, 7, 2, -3\\)" },
        { prompt: "For the A.P. \\(45, 40, 35, \\ldots\\) fill the boxes: \\(t_1 = \\square\\), \\(t_3 = \\square\\), \\(a = \\square\\), \\(d = \\square\\)", answer: "\\(t_1 = 45\\), \\(t_3 = 35\\), \\(a = 45\\), \\(d = -5\\)" },
      ],
      pyqExampleId: "1fa55315-d6e3-411c-8701-29d19fdde723",
      traps: [
        {
          title: "Reading the number in the rule as the first term",
          body: "For \\(t_n = 2n + 7\\) the first term is \\(2(1) + 7 = 9\\), not 7. Always put \\(n = 1\\).",
        },
        {
          title: "Thinking d = 0 makes the terms zero",
          body: "When \\(d = 0\\) every term equals \\(a\\). The board's 2023 and 2025 MCQs (\\(a = 3.5\\), \\(d = 0\\)) offered 0 as a wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-nth-term",
      name: "Finding a given term",
      intuition:
        "Writing terms one by one up to the 30th is slow. The nth term formula jumps straight there: start at a and add d exactly n − 1 times.",
      definition:
        "- \\(t_n = a + (n - 1)d\\): the \\(n^{\\text{th}}\\) term is \\(a\\) plus \\((n - 1)\\) steps of \\(d\\).\n" +
        "- Write the formula, then the values of \\(a\\), \\(d\\) and \\(n\\), then substitute. Each line earns marks.\n" +
        "- Simplifying gives \\(t_n\\) in terms of \\(n\\): for \\(3, 8, 13, 18, \\ldots\\) the book gets \\(t_n = 5n - 2\\).\n" +
        "- The formula also runs backwards: from \\(t_n\\) and \\(d\\) you can find \\(a\\).\n" +
        "- **A term from the end:** read the A.P. backwards. It starts at the last term and its common difference is \\(-d\\).",
      formula: {
        label: "nth term",
        latex: "t_n = a + (n - 1)d",
      },
      authoredExample: {
        prompt: "Find the \\(31^{\\text{st}}\\) term of the A.P. \\(8, 3, -2, -7, \\ldots\\)",
        steps: [
          "\\(a = 8\\), \\(d = 3 - 8 = -5\\), \\(n = 31\\)",
          "\\(t_n = a + (n - 1)d\\)",
          "\\(t_{31} = 8 + (31 - 1)(-5) = 8 + 30 \\times (-5)\\)",
          "\\(t_{31} = 8 - 150 = -142\\)",
        ],
        answer: "\\(t_{31} = -142\\)",
      },
      selfCheckExample: {
        prompt: "For an A.P., \\(t_9 = 5\\) and \\(d = -3\\). Find the first term \\(a\\).",
        steps: [
          "\\(t_9 = a + 8d\\)",
          "\\(5 = a + 8(-3) = a - 24\\)",
          "\\(a = 29\\)",
        ],
        answer: "\\(a = 29\\)",
      },
      practiceSet: [
        { prompt: "Find \\(t_n\\) for the A.P. \\(4, 10, 16, \\ldots\\) and then its \\(20^{\\text{th}}\\) term.", answer: "\\(t_n = 6n - 2\\); \\(t_{20} = 118\\)" },
        { prompt: "Find the third term from the end of the A.P. \\(-4, 1, 6, \\ldots, 71\\).", answer: "Backwards: \\(71, 66, 61\\), so 61" },
        { prompt: "The first two terms of an A.P. are 7 and 2. Find its \\(15^{\\text{th}}\\) term.", answer: "\\(d = -5\\); \\(t_{15} = 7 + 14(-5) = -63\\)" },
      ],
      pyqExampleId: "74e825c2-4676-4e33-b744-3dc273c4e91d",
      traps: [
        {
          title: "Using n instead of n − 1",
          body: "The 31st term adds \\(d\\) thirty times, not thirty-one times: \\(t_{31} = a + 30d\\).",
        },
        {
          title: "Forgetting that a is negative",
          body: "In the Problem Set MCQ the first two terms are \\(-3\\) and 4, so \\(d = 7\\) and \\(t_{21} = -3 + 140 = 137\\). The option 143 comes from using \\(a = 3\\).",
        },
        {
          title: "Adding d when counting from the end",
          body: "Counting back from the last term, take \\(d\\) away: the fourth term from the end of \\(-11, -8, -5, \\ldots, 49\\) is \\(49 - 3 \\times 3 = 40\\) (Problem Set 3).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-which-term",
      name: "Which term is it? How many terms?",
      intuition:
        "Here the term is known and its position n is the unknown. Put the number in place of tn and solve for n. A natural-number n means the number is in the A.P.; a fraction means it is not.",
      definition:
        "- Put the given number for \\(t_n\\) in \\(t_n = a + (n - 1)d\\) and solve for \\(n\\).\n" +
        "- If \\(n\\) is a **natural number**, the number is the \\(n^{\\text{th}}\\) term. If \\(n\\) is a fraction, the number is **not** in the A.P. (the book shows 301 is not in \\(5, 11, 17, 23, \\ldots\\)).\n" +
        "- **Counting multiples:** list the first and the last multiple inside the range; the count is the \\(n\\) for which \\(t_n\\) is the last multiple.\n" +
        "- Find both ends carefully: the three-digit multiples of 4 run from 100 to 996; the multiples of 4 from 10 to 250 run from 12 to 248.",
      formula: {
        label: "Solve for n",
        latex: "n = \\dfrac{t_n - a}{d} + 1",
      },
      authoredExample: {
        prompt: "Which term of the A.P. \\(5, 13, 21, 29, \\ldots\\) is 389?",
        steps: [
          "\\(a = 5\\), \\(d = 13 - 5 = 8\\), \\(t_n = 389\\)",
          "\\(389 = 5 + (n - 1) \\times 8\\)",
          "\\(384 = 8(n - 1)\\), so \\(n - 1 = 48\\)",
          "\\(n = 49\\)",
        ],
        answer: "389 is the \\(49^{\\text{th}}\\) term",
      },
      selfCheckExample: {
        prompt: "Is 200 a term of the A.P. \\(3, 10, 17, 24, \\ldots\\)?",
        steps: [
          "\\(a = 3\\), \\(d = 7\\)",
          "\\(200 = 3 + (n - 1) \\times 7\\), so \\(n - 1 = \\dfrac{197}{7}\\)",
          "\\(7 \\times 28 = 196\\), so 197 is not a multiple of 7 and \\(n\\) is not a natural number.",
        ],
        answer: "No, 200 is not a term of this A.P.",
      },
      practiceSet: [
        { prompt: "Which term of the A.P. \\(90, 86, 82, \\ldots\\) is 2?", answer: "\\(2 = 90 + (n - 1)(-4)\\), so \\(n = 23\\)" },
        { prompt: "How many terms does the A.P. \\(7, 10, 13, \\ldots, 151\\) have?", answer: "\\(151 = 7 + (n - 1) \\times 3\\), so \\(n = 49\\)" },
        { prompt: "Is \\(-150\\) a term of the A.P. \\(10, 6, 2, \\ldots\\)?", answer: "Yes: \\(-150 = 10 + (n - 1)(-4)\\) gives \\(n = 41\\)" },
      ],
      pyqExampleId: "870bd40e-adf9-488e-823b-b69137a2382e",
      traps: [
        {
          title: "Wrong first or last multiple",
          body: "From 10 to 250 the first multiple of 4 is 12, not 10, and the last is 248, not 250 (Practice Set 3.2). Check both ends before using the formula.",
        },
        {
          title: "Accepting a fraction for n",
          body: "\\(n\\) counts terms, so it must be a natural number. For 301 in \\(5, 11, 17, \\ldots\\) the equation gives \\(n = \\dfrac{302}{6}\\), so 301 is not in the A.P.",
        },
        {
          title: "Stopping at n − 1",
          body: "From \\(384 = 8(n - 1)\\) the answer is \\(n = 49\\), not 48. Add the 1 back before writing the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-two-terms",
      name: "Two facts given: find a and d, and prove results",
      intuition:
        "Each fact about a term becomes one equation in a and d. Two facts give two equations; subtract them to remove a, find d, then go back for a.",
      definition:
        "- Write each given term as \\(a + (n - 1)d\\): for example \\(t_{12} = a + 11d\\).\n" +
        "- Subtract one equation from the other: \\(a\\) cancels and \\(d\\) is left. Put \\(d\\) back to find \\(a\\).\n" +
        "- A sum of two terms is one equation: \\(t_5 + t_7 = 2a + 10d\\).\n" +
        "- Two A.P.s with equal \\(n^{\\text{th}}\\) terms: write \\(t_n\\) of each in terms of \\(n\\) and equate them.\n" +
        "- **Proof asked in 2018 and 2022:** if \\(t_9 = 0\\), then \\(a + 8d = 0\\), so \\(a = -8d\\). Then \\(t_{19} = a + 18d = 10d\\) and \\(t_{29} = a + 28d = 20d = 2 \\times t_{19}\\).\n" +
        "- The difference of two terms needs only \\(d\\): \\(t_m - t_n = (m - n)d\\).",
      formula: {
        label: "Two terms",
        latex: "t_m - t_n = (m - n)d",
      },
      authoredExample: {
        prompt: "The \\(6^{\\text{th}}\\) and \\(15^{\\text{th}}\\) terms of an A.P. are 23 and 59. Find \\(a\\), \\(d\\) and the \\(40^{\\text{th}}\\) term.",
        steps: [
          "\\(t_6 = a + 5d = 23\\) . . . (I)",
          "\\(t_{15} = a + 14d = 59\\) . . . (II)",
          "Subtract (I) from (II): \\(9d = 36\\), so \\(d = 4\\).",
          "From (I): \\(a = 23 - 5 \\times 4 = 3\\)",
          "\\(t_{40} = 3 + 39 \\times 4 = 3 + 156 = 159\\)",
        ],
        answer: "\\(a = 3\\), \\(d = 4\\), \\(t_{40} = 159\\)",
      },
      selfCheckExample: {
        prompt: "If the \\(7^{\\text{th}}\\) term of an A.P. is zero, show that its \\(25^{\\text{th}}\\) term is three times its \\(13^{\\text{th}}\\) term.",
        steps: [
          "\\(t_7 = a + 6d = 0\\), so \\(a = -6d\\).",
          "\\(t_{13} = a + 12d = -6d + 12d = 6d\\)",
          "\\(t_{25} = a + 24d = -6d + 24d = 18d = 3 \\times 6d\\)",
        ],
        answer: "\\(t_{25} = 18d = 3 \\times t_{13}\\). Hence proved.",
      },
      practiceSet: [
        { prompt: "In an A.P. \\(t_4 = 10\\), and the sum of \\(t_6\\) and \\(t_{10}\\) is 44. Find \\(a\\) and \\(d\\).", answer: "\\(a + 3d = 10\\) and \\(a + 7d = 22\\): \\(d = 3\\), \\(a = 1\\)" },
        { prompt: "For the A.P.s \\(3, 8, 13, \\ldots\\) and \\(31, 34, 37, \\ldots\\), which term is the same in both?", answer: "\\(5n - 2 = 3n + 28\\) gives \\(n = 15\\); both \\(15^{\\text{th}}\\) terms are 73" },
        { prompt: "For an A.P., \\(d = 3\\). Find \\(t_{17} - t_9\\).", answer: "\\(8d = 24\\)" },
      ],
      pyqExampleId: "7264e48e-79c7-492f-a422-884b4b68063a",
      traps: [
        {
          title: "Subtracting in a different order on each side",
          body: "From \\(a + 14d = 59\\) and \\(a + 5d = 23\\), take left from left and right from right in the same order: \\(9d = 36\\).",
        },
        {
          title: "Counting one step too many",
          body: "\\(t_{18} - t_{13} = 5d\\), not \\(6d\\): the number of steps is \\(18 - 13\\). With \\(d = 5\\) the answer is 25 (Problem Set MCQ).",
        },
        {
          title: "Stopping after finding d",
          body: "'Find the A.P.' wants \\(a\\) and \\(d\\) and then the terms written out, such as \\(2, 7, 12, 17, \\ldots\\) for \\(a = 2\\), \\(d = 5\\).",
        },
      ],
    },
  ],
};
