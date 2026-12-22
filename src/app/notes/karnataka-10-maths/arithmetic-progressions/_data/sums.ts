import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_AP_SUMS_NOTE: SubtopicNote = {
  subtopicName: "Sum of First n Terms of an AP",
  title: "Sum of the First n Terms, and Rebuilding an AP from Its Sum",
  oneLineDefinition:
    "The sum of the first n terms of an AP is Sₙ = n/2 [2a + (n − 1)d], or n/2 (a + l) when the last term l is known.",
  whyItMatters:
    "9 questions, more than half the chapter. The two-mark question asked the sum of the first 20 terms of a given AP in 2024, 2025 and 2026. One-mark questions asked a term from two sums (2024) and the sum formula with the first and last terms (2026). Four-mark long answers asked you to rebuild an AP from its sums and terms in 2023 (both the question and its OR), 2024 and 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmap-sum-of-n",
      name: "The two sum formulas",
      intuition:
        "Write the sum forwards and backwards and add the two lines: each column adds up to first term plus last term. There are n such columns, and the sum was counted twice, so Sₙ is n times (first plus last), halved.",
      definition:
        "- \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\): use it when you know \\(a\\), \\(d\\) and \\(n\\).\n" +
        "- \\(S_n = \\dfrac{n}{2}(a + l)\\), with \\(l = a_n\\) the last term: use it when you know the first and last terms.\n" +
        "- If only the last term is given, find \\(n\\) first from \\(l = a + (n - 1)d\\).\n" +
        "- The sum of the first \\(n\\) natural numbers is \\(\\dfrac{n(n + 1)}{2}\\).\n" +
        "- Write \\(a\\), \\(d\\) and \\(n\\) on one line before you substitute; the board asks you to work \"using formula\".",
      formula: {
        label: "Sum of the first n terms",
        latex: "S_n = \\dfrac{n}{2}\\left[2a + (n - 1)d\\right] = \\dfrac{n}{2}(a + l)",
        symbols: [
          { symbol: "\\(S_n\\)", meaning: "sum of the first n terms" },
          { symbol: "\\(l\\)", meaning: "last term, the nth term" },
        ],
      },
      authoredExample: {
        prompt: "Find the sum of the first 15 terms of the AP \\(8, 11, 14, \\ldots\\) using the formula.",
        steps: [
          "\\(a = 8\\), \\(d = 3\\), \\(n = 15\\).",
          "\\(S_{15} = \\dfrac{15}{2}[2(8) + 14(3)] = \\dfrac{15}{2}(16 + 42)\\).",
          "\\(= \\dfrac{15}{2} \\times 58 = 15 \\times 29\\).",
        ],
        answer: "\\(S_{15} = 435\\)",
      },
      selfCheckExample: {
        prompt: "Find the sum \\(7 + 12 + 17 + \\ldots + 97\\).",
        steps: [
          "\\(a = 7\\), \\(d = 5\\), \\(l = 97\\). From \\(97 = 7 + (n - 1)5\\), \\(n - 1 = 18\\), so \\(n = 19\\).",
          "\\(S_{19} = \\dfrac{19}{2}(7 + 97) = 19 \\times 52\\).",
        ],
        answer: "988",
      },
      practiceSet: [
        { prompt: "Find the sum of the first 30 natural numbers.", answer: "\\(\\dfrac{30 \\times 31}{2} = 465\\)" },
        { prompt: "Find the sum of the first 12 terms of the AP \\(-4, -1, 2, \\ldots\\)", answer: "\\(6(-8 + 33) = 150\\)" },
        { prompt: "How many terms of the AP \\(2, 8, 14, \\ldots\\) add up to 184?", answer: "\\(n(3n - 1) = 184\\), so \\(n = 8\\)" },
      ],
      pyqExampleId: "3b6087db-171f-41bd-ace6-221b717ce1af",
      traps: [
        {
          title: "nd instead of (n − 1)d",
          body: "Inside the bracket it is \\((n - 1)d\\). For the first 15 terms of \\(8, 11, 14, \\ldots\\), that is \\(14 \\times 3\\), not \\(15 \\times 3\\).",
        },
        {
          title: "Forgetting the 2 in 2a",
          body: "The bracket starts with \\(2a\\), twice the first term. Writing \\(a\\) there gives a sum that is too small.",
        },
        {
          title: "Using the last-term formula without the last term",
          body: "\\(\\dfrac{n}{2}(a + l)\\) needs \\(l\\). If the question gives only \\(a\\), \\(d\\) and \\(n\\), use the other formula, or find \\(l\\) first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmap-term-from-sums",
      name: "A term from two sums",
      intuition:
        "The sum of the first 8 terms is the sum of the first 7 terms plus one more term, the 8th. So taking the smaller sum from the bigger one leaves exactly that term.",
      definition:
        "- \\(a_n = S_n - S_{n-1}\\) for \\(n \\geq 2\\).\n" +
        "- \\(S_1 = a_1\\): the sum of the first one term is the first term.\n" +
        "- When \\(S_n\\) is given as a formula in \\(n\\), find \\(a_1 = S_1\\), then \\(a_2 = S_2 - S_1\\), and \\(d = a_2 - a_1\\).\n" +
        "- Once you know a term and a sum, \\(S_n = \\dfrac{n}{2}(a + a_n)\\) can give you \\(n\\).",
      formula: {
        label: "A term from two sums",
        latex: "a_n = S_n - S_{n-1}",
      },
      authoredExample: {
        prompt: "The sum of the first \\(n\\) terms of an AP is \\(S_n = 3n^2 + 2n\\). Find its first term, its common difference and its 8th term.",
        steps: [
          "\\(a_1 = S_1 = 3 + 2 = 5\\).",
          "\\(S_2 = 12 + 4 = 16\\), so \\(a_2 = 16 - 5 = 11\\) and \\(d = 6\\).",
          "\\(a_8 = S_8 - S_7 = (192 + 16) - (147 + 14) = 208 - 161\\).",
        ],
        answer: "\\(a = 5\\), \\(d = 6\\), \\(a_8 = 47\\)",
      },
      selfCheckExample: {
        prompt: "The sum of the first \\(n\\) terms of an AP is \\(S_n = n^2 + 6n\\). Find its 5th term.",
        steps: [
          "\\(S_5 = 25 + 30 = 55\\) and \\(S_4 = 16 + 24 = 40\\).",
          "\\(a_5 = S_5 - S_4\\).",
        ],
        answer: "\\(a_5 = 15\\)",
      },
      practiceSet: [
        { prompt: "The first term of an AP is 6 and the sum of its first two terms is 20. Find the common difference.", answer: "\\(a_2 = 14\\), so \\(d = 8\\)" },
        { prompt: "The sum of the first \\(n\\) terms of an AP is \\(2n^2 - n\\). Write its first three terms.", answer: "1, 5, 9" },
      ],
      pyqExampleId: "1790b593-d699-470e-884c-9ab5b9b2b527",
      traps: [
        {
          title: "Subtracting the wrong sum",
          body: "\\(a_n = S_n - S_{n-1}\\): the bigger sum minus the one just before it. \\(S_n - S_{n+1}\\) gives the next term with a minus sign.",
        },
        {
          title: "Taking S2 as the second term",
          body: "\\(S_2\\) is the first two terms added together. The second term is \\(S_2 - S_1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmap-rebuild-from-sum",
      name: "Rebuilding an AP from sums and terms",
      intuition:
        "The four-mark question hands you a mix of facts: a sum, a last term, a number of terms. Each fact is one equation. Pick the formula that uses what you are given, and the AP appears in two or three lines.",
      definition:
        "- First term, last term and number of terms given: use \\(S_n = \\dfrac{n}{2}(a + l)\\) for the missing one, then \\(l = a + (n - 1)d\\) for \\(d\\).\n" +
        "- Two facts about terms or sums: write each as an equation in \\(a\\) and \\(d\\) and solve them together.\n" +
        "- **Sum of the last k terms** of an AP with \\(n\\) terms: they run from term \\(n - k + 1\\) to term \\(n\\). Find that first one and add with \\(\\dfrac{k}{2}(\\text{first} + \\text{last})\\).\n" +
        "- **\"Show that\" parts:** work out both sides separately and write the line that shows they are equal.",
      formula: {
        label: "Sum with first and last terms",
        latex: "S_n = \\dfrac{n}{2}(a + l), \\qquad l = a + (n - 1)d",
      },
      authoredExample: {
        prompt: "An AP has 12 terms. Its last term is 57 and the sum of all its terms is 354. Find the AP.",
        steps: [
          "\\(354 = \\dfrac{12}{2}(a + 57) = 6(a + 57)\\), so \\(a + 57 = 59\\) and \\(a = 2\\).",
          "\\(57 = 2 + 11d\\), so \\(d = 5\\).",
        ],
        answer: "\\(2, 7, 12, 17, \\ldots\\)",
      },
      selfCheckExample: {
        prompt: "The first term of an AP is 4, its last term is 64 and the sum of its terms is 442. Find the number of terms and the common difference.",
        steps: [
          "\\(442 = \\dfrac{n}{2}(4 + 64) = 34n\\), so \\(n = 13\\).",
          "\\(64 = 4 + 12d\\), so \\(d = 5\\).",
        ],
        answer: "13 terms, \\(d = 5\\)",
      },
      practiceSet: [
        { prompt: "The 2nd term of an AP is 11 and the sum of its first 4 terms is 56. Find the AP.", answer: "\\(a = 5\\), \\(d = 6\\): \\(5, 11, 17, \\ldots\\)" },
        { prompt: "Find the sum of the last 5 terms of the AP \\(2, 6, 10, \\ldots, 78\\).", answer: "There are 20 terms; the last 5 are \\(a_{16} = 62\\) to 78, so the sum is \\(\\dfrac{5}{2}(62 + 78) = 350\\)." },
      ],
      pyqExampleId: "3e88db45-9667-449d-88d2-4b434d698add",
      traps: [
        {
          title: "Starting the last k terms one place too early",
          body: "In an AP of 20 terms, the last 5 terms are terms 16 to 20, not 15 to 20. Count: \\(20 - 5 + 1 = 16\\).",
        },
        {
          title: "A show-that part left as one number",
          body: "If the question says \"show that\", find both quantities and end with a line such as \"so the two sums are equal\". A single number does not show anything.",
        },
      ],
    },
  ],
};
