import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_AP_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum of n Terms of an A.P.",
  title: "Sum of the First n Terms of an A.P.",
  oneLineDefinition:
    "The sum of the first n terms of an A.P. is Sn = n/2 [2a + (n − 1)d], or Sn = n/2 (first term + last term) when the last term is known.",
  whyItMatters:
    "34 questions, twelve of them from board papers, and every board year from 2016 to 2026 asked one. The board set S27 for a = 6 and d = 3 (2020), S9 (2018), Amit's savings over 17 months (2019), Kavita's savings in February 2020 (2024), the sum of the first n even natural numbers (2022), the first five multiples of 3 (2026), and the proof with first term p, second term q and last term r (2023 and 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaap-sum-formula",
      name: "The sum formula",
      intuition:
        "Gauss added 1 to 100 by pairing the first and last numbers: every pair made 101. The sum formula does the same for any A.P.: write it forwards and backwards, add, and halve.",
      definition:
        "- \\(S_n\\) is the **sum of the first \\(n\\) terms**: \\(S_n = t_1 + t_2 + \\cdots + t_n\\).\n" +
        "- Write \\(S_n\\) forwards and backwards and add. Each pair is \\(2a + (n - 1)d\\) and there are \\(n\\) pairs, so \\(2S_n = n[2a + (n - 1)d]\\).\n" +
        "- So \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\), which the book also writes as \\(na + \\dfrac{n(n - 1)}{2}d\\).\n" +
        "- Write the formula, then \\(a\\), \\(d\\) and \\(n\\), then substitute.\n" +
        "- In a story, \\(n\\) is the number of terms (months, days, rows). February 2020 has 29 days because 2020 is a leap year.",
      formula: {
        label: "Sum of n terms",
        latex: "S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right]",
      },
      authoredExample: {
        prompt: "Find the sum of the first 20 terms of the A.P. \\(14, 11, 8, \\ldots\\)",
        steps: [
          "\\(a = 14\\), \\(d = 11 - 14 = -3\\), \\(n = 20\\)",
          "\\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\)",
          "\\(S_{20} = \\dfrac{20}{2}[2(14) + 19(-3)] = 10[28 - 57]\\)",
          "\\(S_{20} = 10 \\times (-29) = -290\\)",
        ],
        answer: "\\(S_{20} = -290\\)",
      },
      selfCheckExample: {
        prompt: "Rahul saves Rs. 30 on the first day, Rs. 35 on the second day, Rs. 40 on the third day, and so on. How much has he saved in all after 30 days?",
        steps: [
          "The savings are in A.P. with \\(a = 30\\), \\(d = 5\\), \\(n = 30\\).",
          "\\(S_{30} = \\dfrac{30}{2}[2(30) + 29(5)] = 15[60 + 145]\\)",
          "\\(S_{30} = 15 \\times 205 = 3075\\)",
        ],
        answer: "Rs. 3075",
      },
      practiceSet: [
        { prompt: "Find the sum of the first 12 terms of the A.P. \\(-5, -1, 3, \\ldots\\)", answer: "\\(S_{12} = 6[-10 + 44] = 204\\)" },
        { prompt: "Find the sum of the first 8 multiples of 7.", answer: "\\(S_8 = 4[14 + 49] = 252\\)" },
        { prompt: "Find \\(S_{15}\\) for the A.P. \\(2.5, 3, 3.5, \\ldots\\)", answer: "\\(S_{15} = \\dfrac{15}{2}[5 + 7] = 90\\)" },
      ],
      pyqExampleId: "50603c12-3c6d-4c39-a82d-2c10dec7612c",
      traps: [
        {
          title: "Writing a instead of 2a",
          body: "The bracket starts with \\(2a\\), not \\(a\\): for \\(14, 11, 8, \\ldots\\) it starts with 28.",
        },
        {
          title: "The wrong number of days",
          body: "2016 and 2020 are leap years: February 2020 has 29 days and the year 2016 has 366 days (board 2024 and Practice Set 3.4).",
        },
        {
          title: "Losing the minus sign",
          body: "For \\(15, 10, 5, \\ldots\\) the sum of 10 terms is \\(5[30 - 45] = -75\\). Dropping the sign gives 75, a wrong option in the Problem Set MCQ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-first-last",
      name: "Sum from the first and last terms",
      intuition:
        "When the last term is known, d is not needed: half the number of terms, times the first term plus the last term, is the sum.",
      definition:
        "- \\(S_n = \\dfrac{n}{2}(t_1 + t_n) = \\dfrac{n}{2}(\\text{first term} + \\text{last term})\\).\n" +
        "- First \\(n\\) natural numbers: \\(S_n = \\dfrac{n(n + 1)}{2}\\).\n" +
        "- First \\(n\\) even natural numbers: \\(S_n = n(n + 1)\\). First \\(n\\) odd natural numbers: \\(S_n = n^2\\).\n" +
        "- **Sum of the multiples in a range:** find the first and last multiple, then \\(n\\) from \\(t_n = a + (n - 1)d\\), then use \\(\\dfrac{n}{2}(t_1 + t_n)\\).\n" +
        "- 'Between 1 and 200' leaves out 1 and 200 themselves.",
      formula: {
        label: "First and last term",
        latex: "S_n = \\dfrac{n}{2}\\left(t_1 + t_n\\right)",
      },
      authoredExample: {
        prompt: "Find the sum of all the multiples of 7 from 20 to 200.",
        steps: [
          "The first multiple is 21 and the last is \\(196 = 7 \\times 28\\); \\(a = 21\\), \\(d = 7\\).",
          "\\(196 = 21 + (n - 1) \\times 7\\), so \\(n - 1 = 25\\) and \\(n = 26\\).",
          "\\(S_{26} = \\dfrac{26}{2}(21 + 196) = 13 \\times 217 = 2821\\)",
        ],
        answer: "2821",
      },
      selfCheckExample: {
        prompt: "Find the sum of the first 40 odd natural numbers.",
        steps: [
          "The sum of the first \\(n\\) odd natural numbers is \\(n^2\\).",
          "\\(40^2 = 1600\\)",
          "Check: the \\(40^{\\text{th}}\\) odd number is 79, and \\(\\dfrac{40}{2}(1 + 79) = 20 \\times 80 = 1600\\).",
        ],
        answer: "1600",
      },
      practiceSet: [
        { prompt: "Find the sum of the first 50 natural numbers.", answer: "\\(\\dfrac{50 \\times 51}{2} = 1275\\)" },
        { prompt: "An A.P. has 18 terms; its first term is 4 and its last term is 89. Find the sum.", answer: "\\(9(4 + 89) = 837\\)" },
        { prompt: "Find the sum of the even numbers between 1 and 100.", answer: "\\(2, 4, \\ldots, 98\\): \\(n = 49\\), sum \\(= \\dfrac{49}{2}(2 + 98) = 2450\\)" },
      ],
      pyqExampleId: "9e47ebfa-e3f5-4cc1-91e7-02275fe83db3",
      traps: [
        {
          title: "Including the end numbers",
          body: "The even numbers between 1 and 200 are \\(2, 4, \\ldots, 198\\); 200 itself is left out, as in Practice Set 3.3.",
        },
        {
          title: "Using the ends of the range as terms",
          body: "The multiples of 4 between 1 and 140 start at 4 and end at 136, not 140. Find the real first and last terms before using the formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-sum-backwards",
      name: "Working back from a sum",
      intuition:
        "Sometimes the sum is given and something else is missing: a term, the number of terms, or one middle term. Write the sum formula with the unknown in it and solve.",
      definition:
        "- \\(S_n = S_{n-1} + t_n\\), so a term is the difference of two sums: \\(t_n = S_n - S_{n-1}\\), and \\(t_1 = S_1\\).\n" +
        "- Only the 2017 and 2018 board papers (older syllabus) gave \\(S_n\\) and asked for terms; the present book has no such example, so give it less time.\n" +
        "- From the sum, the first term and the last term: \\(n = \\dfrac{2S_n}{t_1 + t_n}\\).\n" +
        "- \\(\\dfrac{n(n + 1)}{2} = 36\\) leads to a quadratic; keep only the natural-number root.\n" +
        "- \\(S_{55} = \\dfrac{55}{2}[2a + 54d] = 55(a + 27d)\\), and \\(a + 27d = t_{28}\\): a sum of an odd number of terms gives the middle term.",
      formula: {
        label: "Term from two sums",
        latex: "t_n = S_n - S_{n-1}, \\qquad t_1 = S_1",
      },
      authoredExample: {
        prompt: "For a sequence, \\(S_n = n^2 + 4n\\). Find its first two terms.",
        steps: [
          "\\(t_1 = S_1 = 1 + 4 = 5\\)",
          "\\(S_2 = 4 + 8 = 12\\)",
          "\\(t_2 = S_2 - S_1 = 12 - 5 = 7\\)",
        ],
        answer: "5 and 7",
      },
      selfCheckExample: {
        prompt: "The sum of the first 45 terms of an A.P. is 2160. Find its \\(23^{\\text{rd}}\\) term.",
        steps: [
          "\\(S_{45} = \\dfrac{45}{2}[2a + 44d] = 45(a + 22d)\\)",
          "\\(45(a + 22d) = 2160\\), so \\(a + 22d = 48\\)",
          "\\(t_{23} = a + 22d = 48\\)",
        ],
        answer: "48",
      },
      practiceSet: [
        { prompt: "An A.P. has first term 7, last term 67 and sum 481. How many terms are there, and what is \\(d\\)?", answer: "\\(481 = \\dfrac{n}{2}(74)\\), so \\(n = 13\\); \\(67 = 7 + 12d\\), so \\(d = 5\\)" },
        { prompt: "The sum \\(1 + 2 + 3 + \\cdots + n\\) is 55. Find \\(n\\).", answer: "\\(n(n + 1) = 110\\): \\(n = 10\\) (reject \\(-11\\))" },
        { prompt: "For a sequence, \\(S_n = 3n^2 - n\\). Find \\(t_3\\).", answer: "\\(t_3 = S_3 - S_2 = 24 - 10 = 14\\)" },
      ],
      pyqExampleId: "8d5b6493-67ac-4902-ab25-76846cd8c108",
      traps: [
        {
          title: "Taking a sum for a term",
          body: "\\(S_8\\) is the sum of eight terms. The eighth term alone is \\(S_8 - S_7\\).",
        },
        {
          title: "Keeping the negative root",
          body: "\\(n(n + 1) = 72\\) gives \\(n = 8\\) or \\(n = -9\\). \\(n\\) counts terms, so \\(-9\\) is rejected (Problem Set 3).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaap-sum-proofs",
      name: "Proofs, and choosing the unknown terms",
      intuition:
        "A proof in this chapter is algebra with a and d. Write what is given as an equation and simplify until the bracket you need appears.",
      definition:
        "- **First term \\(p\\), second term \\(q\\), last term \\(r\\) (board 2023 and 2025):** \\(d = q - p\\). From \\(r = p + (n - 1)(q - p)\\), \\(n = \\dfrac{q + r - 2p}{q - p}\\). Then \\(S_n = \\dfrac{n}{2}(p + r) = \\dfrac{(p + r)(q + r - 2p)}{2(q - p)}\\).\n" +
        "- **\\(S_p = S_q\\) with \\(p \\neq q\\) (board 2017):** simplify to \\((p - q)[2a + (p + q - 1)d] = 0\\). Since \\(p - q \\neq 0\\), the bracket is 0, so \\(S_{p+q} = \\dfrac{p + q}{2} \\times 0 = 0\\).\n" +
        "- **Choosing terms:** take three terms in A.P. as \\(a - d, a, a + d\\) (their sum is \\(3a\\)) and four as \\(a - d, a, a + d, a + 2d\\), as the book suggests.\n" +
        "- End a proof with 'Hence proved' after the line that matches the statement.",
      formula: {
        label: "Three terms in A.P.",
        latex: "(a - d) + a + (a + d) = 3a",
      },
      authoredExample: {
        prompt: "Divide 54 into three parts in A.P. such that the product of the two larger parts is 360.",
        steps: [
          "Let the parts be \\(a - d\\), \\(a\\), \\(a + d\\) with \\(d > 0\\).",
          "Sum: \\(3a = 54\\), so \\(a = 18\\).",
          "The two larger parts are \\(a\\) and \\(a + d\\): \\(18(18 + d) = 360\\).",
          "\\(18 + d = 20\\), so \\(d = 2\\).",
        ],
        answer: "16, 18 and 20",
      },
      selfCheckExample: {
        prompt: "The sum of the first 10 terms of an A.P. equals the sum of its first 15 terms. Show that the sum of its first 25 terms is zero.",
        steps: [
          "\\(\\dfrac{10}{2}[2a + 9d] = \\dfrac{15}{2}[2a + 14d]\\)",
          "\\(20a + 90d = 30a + 210d\\), so \\(10a + 120d = 0\\) and \\(2a + 24d = 0\\).",
          "\\(S_{25} = \\dfrac{25}{2}[2a + 24d] = \\dfrac{25}{2} \\times 0 = 0\\)",
        ],
        answer: "\\(S_{25} = 0\\). Hence proved.",
      },
      practiceSet: [
        { prompt: "Find four consecutive terms of an A.P. whose sum is 20 and whose \\(3^{\\text{rd}}\\) and \\(4^{\\text{th}}\\) terms add up to 18.", answer: "\\(2a + d = 10\\), \\(2a + 3d = 18\\): \\(d = 4\\), \\(a = 3\\); terms \\(-1, 3, 7, 11\\)" },
        { prompt: "Three numbers in A.P. add up to 24, and the product of the smallest and the largest is 39. Find them.", answer: "\\(a = 8\\), \\(64 - d^2 = 39\\), \\(d = 5\\): \\(3, 8, 13\\)" },
      ],
      pyqExampleId: "f8e3652d-5dcd-4438-b219-3eab98e13fe6",
      traps: [
        {
          title: "Cancelling without a reason",
          body: "You may divide by \\((p - q)\\) only because \\(p \\neq q\\) is given. Write that line; it carries a mark.",
        },
        {
          title: "Choosing terms that are not in A.P.",
          body: "\\(x, x + 1, x + 2\\) assumes \\(d = 1\\). Take \\(a - d, a, a + d\\) so that the sum becomes \\(3a\\) and \\(d\\) comes from the other condition.",
        },
      ],
    },
  ],
};
