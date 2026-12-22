import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_AP_NTH_NOTE: SubtopicNote = {
  subtopicName: "nth Term of an AP",
  title: "The nth Term: Any Term, How Many Terms, and Counting Multiples",
  oneLineDefinition:
    "The nth term of an AP with first term a and common difference d is a + (n − 1)d, and the same formula, run backwards, tells you how many terms a list has.",
  whyItMatters:
    "8 questions, from every paper of 2023 to 2026. Five are one-mark parts: the fifth term in letters (2023), the nth term from a and d and the eleventh term of an AP (2024), the number of terms up to a last term and the nth term formula itself (2026). The three written ones count the multiples of a number between two limits (2024), the number of terms of an AP (2025) and a term of an AP whose first and last terms are known (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmap-general-term",
      name: "Writing any term with a + (n − 1)d",
      intuition:
        "To reach the nth term you start at the first term and take n − 1 steps of size d. The first term needs no step, which is why it is n − 1 and not n.",
      definition:
        "- \\(a_n = a + (n - 1)d\\).\n" +
        "- Write a and d on the first line, then put n in.\n" +
        "- For the nth term \"in terms of n\", open the bracket: \\(a + dn - d\\).\n" +
        "- Check your expression with \\(n = 1\\): it must give the first term.",
      formula: {
        label: "nth term of an AP",
        latex: "a_n = a + (n - 1)d",
        symbols: [
          { symbol: "\\(a\\)", meaning: "first term" },
          { symbol: "\\(d\\)", meaning: "common difference" },
          { symbol: "\\(n\\)", meaning: "position of the term" },
        ],
      },
      authoredExample: {
        prompt: "Find the 20th term of the AP \\(5, 9, 13, \\ldots\\)",
        steps: [
          "\\(a = 5\\), \\(d = 9 - 5 = 4\\), \\(n = 20\\).",
          "\\(a_{20} = 5 + (20 - 1) \\times 4 = 5 + 76\\).",
        ],
        answer: "81",
      },
      selfCheckExample: {
        prompt: "Find the 15th term of the AP \\(-8, -5, -2, \\ldots\\)",
        steps: [
          "\\(a = -8\\), \\(d = 3\\).",
          "\\(a_{15} = -8 + 14 \\times 3 = -8 + 42\\).",
        ],
        answer: "34",
      },
      practiceSet: [
        { prompt: "Find the 10th term of the AP \\(2.5, 4, 5.5, \\ldots\\)", answer: "\\(2.5 + 9 \\times 1.5 = 16\\)" },
        { prompt: "The nth term of an AP is \\(6n - 1\\). Write its first term and its common difference.", answer: "First term 5; \\(d = 6\\)" },
      ],
      pyqExampleId: "ac1d1a2f-9a5b-4a3e-841a-1c65bf8a3f00",
      traps: [
        {
          title: "n in place of n − 1",
          body: "\\(a + nd\\) is the term AFTER the nth. The 5th term is \\(a + 4d\\), four steps from the start.",
        },
        {
          title: "No check with n = 1",
          body: "An nth term like \\(4n + 3\\) for the AP \\(3, 7, 11\\) fails at \\(n = 1\\) (it gives 7). The right one is \\(4n - 1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmap-term-count",
      name: "How many terms, and which term is a given number",
      intuition:
        "If you know where the list ends, put the last term in place of \\(a_n\\) and solve for n. The answer must be a whole number; if it is not, that number is not in the list.",
      definition:
        "- Last term \\(l = a + (n - 1)d\\), so \\(n = \\dfrac{l - a}{d} + 1\\).\n" +
        "- The same working tells you which term equals a given number.\n" +
        "- If n comes out as a fraction or a negative number, the number is not a term.\n" +
        "- For a falling AP, d is negative and so is \\(l - a\\); n is still positive.",
      formula: {
        label: "Number of terms up to the last term l",
        latex: "n = \\frac{l - a}{d} + 1",
      },
      authoredExample: {
        prompt: "How many terms are there in the AP \\(9, 14, 19, \\ldots, 124\\)?",
        steps: [
          "\\(a = 9\\), \\(d = 5\\), \\(l = 124\\).",
          "\\(9 + (n - 1) \\times 5 = 124\\), so \\((n - 1) \\times 5 = 115\\).",
          "\\(n - 1 = 23\\).",
        ],
        answer: "24 terms",
      },
      selfCheckExample: {
        prompt: "Which term of the AP \\(3, 8, 13, \\ldots\\) is 78?",
        steps: ["\\(3 + (n - 1) \\times 5 = 78\\), so \\(n - 1 = 15\\)."],
        answer: "The 16th term",
      },
      practiceSet: [
        { prompt: "Which term of the AP \\(21, 18, 15, \\ldots\\) is \\(-81\\)?", answer: "\\(n - 1 = \\dfrac{-81 - 21}{-3} = 34\\), so the 35th term" },
        { prompt: "Is 100 a term of the AP \\(4, 10, 16, \\ldots\\)?", answer: "Yes: \\(n - 1 = \\dfrac{96}{6} = 16\\), so it is the 17th term" },
      ],
      pyqExampleId: "a72b7881-1eb0-4f23-96fe-8c94e7e9e76f",
      traps: [
        {
          title: "Forgetting the + 1",
          body: "\\(\\dfrac{l - a}{d}\\) counts the gaps, not the terms. There is always one more term than gaps.",
        },
        {
          title: "A fraction accepted as n",
          body: "If n comes out as \\(12.5\\), the number is not in the AP. A position is always a whole number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmap-multiples-between",
      name: "Counting the numbers with a property between two limits",
      intuition:
        "The multiples of a number, or the odd numbers, or the two-digit numbers of some kind, form an AP. Find the first and the last one inside the limits, then count the terms.",
      definition:
        "- Find the **first** number of the kind at or after the lower limit and the **last** at or before the upper limit.\n" +
        "- \"Between\" leaves the two limits out.\n" +
        "- The common difference is the number you are taking multiples of (2 for odd or even numbers).\n" +
        "- Then use \\(l = a + (n - 1)d\\) to find n.",
      formula: {
        label: "Count from the first to the last",
        latex: "n = \\frac{l - a}{d} + 1",
      },
      authoredExample: {
        prompt: "How many two-digit numbers are divisible by 7?",
        steps: [
          "The first is 14 and the last is 98: an AP with \\(a = 14\\), \\(d = 7\\).",
          "\\(14 + (n - 1) \\times 7 = 98\\), so \\((n - 1) \\times 7 = 84\\).",
          "\\(n - 1 = 12\\).",
        ],
        answer: "13 numbers",
      },
      selfCheckExample: {
        prompt: "Find the largest multiple of 6 below 200, and say which multiple of 6 it is.",
        steps: ["\\(200 \\div 6 = 33\\) remainder 2, so the largest is \\(6 \\times 33\\)."],
        answer: "198, the 33rd multiple of 6",
      },
      practiceSet: [
        { prompt: "Find the 10th multiple of 7 that is greater than 100.", answer: "The first is 105, so \\(105 + 9 \\times 7 = 168\\)" },
        { prompt: "How many terms of the AP \\(1, 4, 7, \\ldots\\) are less than 50?", answer: "The last is 49: \\(n - 1 = 16\\), so 17 terms" },
      ],
      pyqExampleId: "742dbda2-2a4d-46dc-a4ae-789fdda9e89b",
      traps: [
        {
          title: "Starting from the limit",
          body: "Between 20 and 90, the first multiple of 6 is 24, not 20. Use the first number that really has the property.",
        },
        {
          title: "Counting the end that is not allowed",
          body: "\"Between 30 and 60\" leaves out 30 and 60, even if they are multiples. \"From 30 to 60\" keeps them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmap-d-from-two-terms",
      name: "Finding d from two known terms, then another term",
      intuition:
        "Two terms of an AP are a known number of steps apart. Their difference, shared out over those steps, gives d, and then any term follows.",
      definition:
        "- \\(a_p - a_q = (p - q)d\\).\n" +
        "- With the first and last of n terms: \\(l = a + (n - 1)d\\), so \\(d = \\dfrac{l - a}{n - 1}\\).\n" +
        "- Then find the term asked for with \\(a + (n - 1)d\\).\n" +
        "- **The mth term from the end** of an AP with last term l is \\(l - (m - 1)d\\).",
      formula: {
        label: "Two terms give d",
        latex: "a_p - a_q = (p - q)d",
      },
      authoredExample: {
        prompt: "The 4th term of an AP is 17 and the 9th term is 42. Find the first term, d and the 20th term.",
        steps: [
          "\\(a_9 - a_4 = 5d = 42 - 17 = 25\\), so \\(d = 5\\).",
          "\\(a + 3 \\times 5 = 17\\), so \\(a = 2\\).",
          "\\(a_{20} = 2 + 19 \\times 5 = 97\\).",
        ],
        answer: "\\(a = 2\\), \\(d = 5\\), 20th term 97",
      },
      selfCheckExample: {
        prompt: "The 5th term of an AP is 20 and the 12th term is 48. Find d and the first term.",
        steps: [
          "\\(7d = 48 - 20 = 28\\), so \\(d = 4\\).",
          "\\(a + 4 \\times 4 = 20\\).",
        ],
        answer: "\\(d = 4\\), first term 4",
      },
      practiceSet: [
        { prompt: "Find the 11th term from the end of the AP \\(3, 8, 13, \\ldots, 253\\).", answer: "\\(253 - 10 \\times 5 = 203\\)" },
        { prompt: "The 3rd term of an AP is 12 and the 7th term is 32. Find its first term.", answer: "\\(4d = 20\\), \\(d = 5\\), so \\(a = 2\\)" },
      ],
      pyqExampleId: "115e545f-af2b-4822-befb-2d5911f59c10",
      traps: [
        {
          title: "Dividing by the number of terms",
          body: "From the 1st to the 30th term there are 29 steps. Share the difference over \\(n - 1\\), not n.",
        },
        {
          title: "Adding the positions",
          body: "Two terms in positions 4 and 9 are \\(9 - 4 = 5\\) steps apart. Use the difference of the positions, never their sum.",
        },
      ],
    },
  ],
};
