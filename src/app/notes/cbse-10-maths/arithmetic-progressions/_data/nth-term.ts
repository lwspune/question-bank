import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AP_NTH_TERM_NOTE: SubtopicNote = {
  subtopicName: "nth Term of an AP",
  title: "The nth Term: Finding Any Term, Counting Terms",
  oneLineDefinition:
    "The nth term of an AP with first term a and common difference d is a + (n − 1)d: from it you can find any term, which term a number is, how many terms a list has, and a term counted from the end.",
  whyItMatters:
    "130 questions, ninety-two of them from the board papers. Every year from 2022 to 2026 the board used the nth term, most often in a case study (matchsticks, cable cars, running lanes, a car loan) and in one-mark MCQs on the common difference or a term from the end.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmap-nth-term",
      name: "The nth term formula",
      intuition:
        "To reach the nth term you start at a and take n − 1 steps of size d. The first term needs no step, the second needs one, the tenth needs nine.",
      definition:
        "- **nth term:** \\(a_n = a + (n - 1)d\\).\n" +
        "- Given \\(a_n\\) as an expression in \\(n\\) such as \\(pn + q\\), the list is an AP with **\\(d = p\\)** (the coefficient of \\(n\\)) and first term \\(p + q\\).\n" +
        "- **Missing terms** in boxes: use the terms you know to find \\(d\\) first, then fill in.\n" +
        "- The general term with letters: first term \\(p\\), difference \\(q\\) gives \\(a_{10} = p + 9q\\).",
      formula: {
        label: "nth term",
        latex: "a_n = a + (n - 1)d",
      },
      authoredExample: {
        prompt: "Find the 15th term of the AP \\(4, \\dfrac{17}{4}, \\dfrac{9}{2}, \\ldots\\)",
        steps: [
          "\\(a = 4\\), \\(d = \\dfrac{17}{4} - 4 = \\dfrac{1}{4}\\).",
          "\\(a_{15} = 4 + 14 \\times \\dfrac{1}{4} = 4 + \\dfrac{7}{2} = \\dfrac{15}{2}\\).",
        ],
        answer: "15/2",
      },
      selfCheckExample: {
        prompt: "The nth term of an AP is \\(6n - 1\\). Find its common difference and first term.",
        steps: [
          "\\(d\\) is the coefficient of \\(n\\): 6.",
          "\\(a_1 = 6 - 1 = 5\\).",
        ],
        answer: "d = 6, a = 5",
      },
      practiceSet: [
        { prompt: "Find the 12th term of \\(9, 5, 1, \\ldots\\)", answer: "9 + 11(−4) = −35" },
        { prompt: "Fill the boxes: \\(3, \\square, \\square, 15\\).", answer: "d = 4: 7, 11" },
        { prompt: "Find the nth term of \\(\\dfrac{1}{2}, \\dfrac{3}{2}, \\dfrac{5}{2}, \\ldots\\)", answer: "n − 1/2" },
        { prompt: "The nth term of an AP is \\(\\sqrt{3}\\,n - 2\\). Find its common difference.", answer: "√3" },
      ],
      pyqExampleId: "45dd4136-5f01-4127-8eb9-99677e392050",
      traps: [
        {
          title: "The constant taken as d",
          body: "For aₙ = 3n + 7 the common difference is 3, the coefficient of n; 7 and 3n are both offered as wrong options (board 2023 MCQ).",
        },
        {
          title: "Using n steps instead of n − 1",
          body: "The 10th term is a + 9d, not a + 10d: with first term p and difference q it is p + 9q (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-which-term",
      name: "Which term is it? How many terms?",
      intuition:
        "Put the given number equal to a + (n − 1)d and solve for n. The number is a term only if n comes out a natural number; the last term's n is the number of terms.",
      definition:
        "- **Which term is \\(x\\)?** Solve \\(a + (n - 1)d = x\\). If \\(n\\) is a **natural number**, \\(x\\) is the \\(n\\)th term; if not, \\(x\\) is **not a term**.\n" +
        "- **Number of terms:** put the last term \\(l\\) in: \\(l = a + (n - 1)d\\).\n" +
        "- **First negative term:** solve \\(a + (n - 1)d < 0\\) and take the **smallest natural** \\(n\\) that works.\n" +
        "- **Equal nth terms of two APs:** set the two nth terms equal and solve for \\(n\\).",
      formula: {
        label: "Solve for n",
        latex: "n = \\frac{a_n - a}{d} + 1",
      },
      authoredExample: {
        prompt: "Which term of the AP \\(83, 78, 73, \\ldots\\) is the first negative term?",
        steps: [
          "\\(a = 83\\), \\(d = -5\\). Need \\(83 - 5(n - 1) < 0\\), that is \\(88 - 5n < 0\\).",
          "\\(n > 17.6\\), so the smallest natural \\(n\\) is 18.",
          "Check: \\(a_{17} = 3\\), \\(a_{18} = -2\\).",
        ],
        answer: "The 18th term (−2)",
      },
      selfCheckExample: {
        prompt: "Is 200 a term of \\(7, 12, 17, \\ldots\\)?",
        steps: [
          "\\(7 + 5(n - 1) = 200\\) gives \\(n - 1 = 38.6\\).",
          "\\(n\\) is not a natural number.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "How many terms are in \\(4, 9, 14, \\ldots, 199\\)?", answer: "40" },
        { prompt: "Which term of \\(-20, -17, -14, \\ldots\\) is 46?", answer: "23rd" },
        { prompt: "For what \\(n\\) are the nth terms of \\(13, 15, 17, \\ldots\\) and \\(3, 7, 11, \\ldots\\) equal?", answer: "13 + 2(n − 1) = 3 + 4(n − 1): n = 6" },
        { prompt: "Is any term of \\(30, 26, 22, \\ldots\\) zero?", answer: "No: n = 8.5 is not natural" },
      ],
      pyqExampleId: "1829aa9e-6333-4f63-9212-fddecc5aad42",
      traps: [
        {
          title: "Rounding n down for the first negative term",
          body: "For 65, 61, 57, ... the condition gives n > 17¼, so the first negative term is the 18th, not the 17th (board 2023).",
        },
        {
          title: "A fractional n accepted",
          body: "When n comes out as a fraction the number is not a term at all: no term of 21, 18, 15, ... is 0 (NCERT).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-counting",
      name: "Counting multiples in a range",
      intuition:
        "The multiples of a number inside a range form an AP whose difference is that number. Find the first and last multiple that actually lie in the range, then count terms.",
      definition:
        "- Find the **first multiple** inside the range and the **last multiple** inside it.\n" +
        "- \"Between \\(p\\) and \\(q\\)\" leaves out \\(p\\) and \\(q\\) themselves.\n" +
        "- With \\(a\\) = first, \\(l\\) = last, \\(d\\) = the number: \\(n = \\dfrac{l - a}{d} + 1\\).\n" +
        "- Two-digit numbers run 10 to 99, three-digit 100 to 999.\n" +
        "- \"Divisible by 5 but not by 2\" means odd multiples of 5: \\(d = 10\\).\n" +
        "- If \\(n\\) comes out a fraction, the first or last multiple was wrong.",
      formula: {
        label: "Count",
        latex: "n = \\frac{l - a}{d} + 1",
      },
      authoredExample: {
        prompt: "How many multiples of 7 lie between 30 and 300?",
        steps: [
          "First multiple above 30: 35. Last below 300: 294.",
          "\\(n = \\dfrac{294 - 35}{7} + 1 = 37 + 1 = 38\\).",
        ],
        answer: "38",
      },
      selfCheckExample: {
        prompt: "How many two-digit numbers are divisible by 4?",
        steps: [
          "First 12, last 96, \\(d = 4\\).",
          "\\(n = \\dfrac{96 - 12}{4} + 1 = 22\\).",
        ],
        answer: "22",
      },
      practiceSet: [
        { prompt: "How many three-digit numbers are divisible by 9?", answer: "108 to 999: 100" },
        { prompt: "How many multiples of 8 lie between 20 and 200?", answer: "24 to 192: 22" },
        { prompt: "How many odd multiples of 3 lie between 1 and 100?", answer: "3, 9, ..., 99 with d = 6: 17" },
      ],
      pyqExampleId: "931f3a51-e8ab-4ec5-99f7-6d4b61cabac0",
      traps: [
        {
          title: "Using the ends of the range as terms",
          body: "Multiples of 4 between 12 and 250 start at 16, not 12, and end at 248: n = 59. An option like 59.5 comes from using 250 as the last term (board 2026 MCQ).",
        },
        {
          title: "Forgetting the + 1",
          body: "(360 − 30)/6 = 55 counts the gaps, not the numbers: the multiples of 6 between 25 and 363 number 56 (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-two-terms",
      name: "Two terms given: find a and d",
      intuition:
        "Two terms of an AP are two equations in a and d. Subtracting them removes a, because the gap between the mth and nth terms is just (m − n) steps of d.",
      definition:
        "- Write each given term as \\(a + (k - 1)d\\) and solve the pair.\n" +
        "- **Difference of terms:** \\(a_m - a_n = (m - n)d\\), so \\(d = \\dfrac{a_m - a_n}{m - n}\\).\n" +
        "- \"The 17th term exceeds the 10th by 7\" means \\(a_{17} - a_{10} = 7\\).\n" +
        "- Two APs with the **same** \\(d\\) keep the **same gap** between their matching terms.",
      formula: {
        label: "Two terms",
        latex: "a_m - a_n = (m - n)d",
      },
      authoredExample: {
        prompt: "The 4th term of an AP is 13 and the 9th term is 33. Find the 20th term.",
        steps: [
          "\\(a_9 - a_4 = 5d = 20\\), so \\(d = 4\\).",
          "\\(a + 3d = 13\\) gives \\(a = 1\\).",
          "\\(a_{20} = 1 + 19 \\times 4 = 77\\).",
        ],
        answer: "77",
      },
      selfCheckExample: {
        prompt: "In an AP, \\(a_{12} - a_7 = 30\\). Find \\(d\\).",
        steps: [
          "\\(5d = 30\\).",
        ],
        answer: "d = 6",
      },
      practiceSet: [
        { prompt: "The 5th term is 19 and the 11th is 43. Find the AP.", answer: "d = 4, a = 3: 3, 7, 11, ..." },
        { prompt: "Which term of the AP with \\(a_2 = 14\\), \\(a_6 = 2\\) is zero?", answer: "d = −3, a = 17: n − 1 = 17/3, no term is zero" },
        { prompt: "Two APs have the same \\(d\\); their 50th terms differ by 12. By how much do their 80th terms differ?", answer: "12" },
        { prompt: "If \\(a_{10} = 2a_4\\) and \\(a_1 = 3\\), find \\(d\\).", answer: "3 + 9d = 6 + 6d: d = 1" },
      ],
      pyqExampleId: "aeeb884d-1592-40a0-a58e-fca9351cfc3b",
      traps: [
        {
          title: "Writing the answer with d still in it",
          body: "a₂₀ − a₁₅ = 20 gives 5d = 20, so d = 4; the option 4d is a slip (board 2024 MCQ).",
        },
        {
          title: "A ± that is not there",
          body: "a₁₄ − a₈ = 24 gives 6d = 24 and d = 4 exactly: the difference has a sign, so ±4 is wrong (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-from-end",
      name: "A term from the end",
      intuition:
        "Read the AP backwards: it starts at the last term l and steps by −d. So the nth term from the end is l − (n − 1)d.",
      definition:
        "- **nth term from the end:** \\(l - (n - 1)d\\), where \\(l\\) is the last term.\n" +
        "- Or: if the AP has \\(m\\) terms, the nth from the end is the \\((m - n + 1)\\)th from the start.\n" +
        "- \"Towards the first term\" just means counting from the end.\n" +
        "- Keep the sign of \\(d\\): for a decreasing AP, \\(d\\) is negative and \\(-(n - 1)d\\) is added.",
      formula: {
        label: "From the end",
        latex: "n\\text{th term from the end} = l - (n - 1)d",
      },
      authoredExample: {
        prompt: "Find the 8th term from the end of \\(5, 9, 13, \\ldots, 185\\).",
        steps: [
          "\\(l = 185\\), \\(d = 4\\).",
          "\\(185 - 7 \\times 4 = 157\\).",
        ],
        answer: "157",
      },
      selfCheckExample: {
        prompt: "Find the 6th term from the end of \\(40, 37, 34, \\ldots, -14\\).",
        steps: [
          "\\(l = -14\\), \\(d = -3\\).",
          "\\(-14 - 5 \\times (-3) = 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the 10th term from the end of \\(2, 6, 10, \\ldots, 102\\).", answer: "102 − 36 = 66" },
        { prompt: "Find the 4th term from the end of \\(-8, -5, -2, \\ldots, 37\\).", answer: "28" },
        { prompt: "An AP has 30 terms. Which term from the start is the 12th from the end?", answer: "19th" },
      ],
      pyqExampleId: "277620f6-7ccb-448e-b14c-716a37c46275",
      traps: [
        {
          title: "Using the first term instead of the last",
          body: "For 3, 6, 9, ..., 198 the 10th term from the end is 198 − 27 = 171; 168 does not come from the formula, so the assertion is false (board 2025 assertion-reason).",
        },
        {
          title: "The sign of d in a decreasing AP",
          body: "For 20, 13, 6, ..., −148, d = −7, so the 13th from the end is −148 + 84 = −64 (board 2023 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-term-stories",
      name: "Case studies on the nth term",
      intuition:
        "In a story, the first thing to do is write the first three numbers the story gives you. Once you have a and d, every part of the case study is the nth term formula.",
      definition:
        "- Write the first few values from the story, then read \\(a\\) and \\(d\\).\n" +
        "- Decide what \\(n\\) counts: rounds, rows, poles, instalments, years.\n" +
        "- \"After 4 years\" of service and similar phrases: decide whether the start is term 1 or a term 0 before writing the equation.\n" +
        "- Counting from the other end (from the top, from the bottom row) is the term-from-the-end idea.\n" +
        "- Give the answer in the story's units (m, ₹, seconds).",
      formula: {
        label: "In a story",
        latex: "a_n = a + (n - 1)d",
      },
      authoredExample: {
        prompt: "A ladder of 21 rungs has rungs 60 cm long at the bottom, each rung 2 cm shorter than the one below. How long is the 15th rung from the bottom, and the 5th from the top?",
        steps: [
          "From the bottom: \\(a = 60\\), \\(d = -2\\). \\(a_{15} = 60 - 28 = 32\\) cm.",
          "The top rung is \\(a_{21} = 60 - 40 = 20\\) cm. The 5th from the top is the 17th from the bottom: \\(60 - 32 = 28\\) cm.",
        ],
        answer: "32 cm and 28 cm",
      },
      selfCheckExample: {
        prompt: "A savings plan starts at ₹ 200 in month 1 and rises by ₹ 25 each month. What is saved in month 12?",
        steps: [
          "\\(a_{12} = 200 + 11 \\times 25\\).",
        ],
        answer: "₹ 475",
      },
      practiceSet: [
        { prompt: "Seats in a hall: 18 in row 1, 21 in row 2, 24 in row 3, ... How many in row 15?", answer: "18 + 14 × 3 = 60" },
        { prompt: "Simple interest on ₹ 5000 at 6% a year: do the interests after 1, 2, 3 years form an AP? Find the 20th year's.", answer: "300, 600, 900, ...: yes; ₹ 6000" },
        { prompt: "A pattern uses 5, 9, 13, ... sticks. Which figure uses 85 sticks?", answer: "5 + 4(n − 1) = 85: figure 21" },
      ],
      pyqExampleId: "6dcd7743-957b-4d93-b6c7-b373a0dfee40",
      traps: [
        {
          title: "Counting from the wrong end",
          body: "In the cable-car case study the 15th pole from the top is 300 + 14 × 150 m from the top, because the top pole is 300 m away (board 2025). Similarly the 4th row from the bottom of a 10-row triangle is the 7th row.",
        },
        {
          title: "The start of service read as term 1",
          body: "\"₹ 15,000 after 4 years\" has had four increments: a + 4d = 15000 gives a starting salary of ₹ 13,000 (board 2024). Read as the 4th term instead (a + 3d), it gives ₹ 13,500, the board's answer; the increment, ₹ 500, is the same either way.",
        },
      ],
    },
  ],
};
