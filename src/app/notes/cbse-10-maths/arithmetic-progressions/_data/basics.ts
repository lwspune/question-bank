import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AP_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Progressions and Common Difference",
  title: "What Makes an AP: First Term and Common Difference",
  oneLineDefinition:
    "An arithmetic progression is a list of numbers in which each term after the first is got by adding the same fixed number d, the common difference, to the term before it.",
  whyItMatters:
    "62 questions, thirty-two of them from the board papers. Every year from 2022 to 2026 the board gave three terms in AP with an unknown and asked for its value or for the numbers themselves. The other items ask whether a list or a situation is an AP, and for its common difference.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmap-is-ap",
      name: "Is it an AP?",
      intuition:
        "Subtract each term from the next. If every difference is the same number, the list is an AP; if even one difference is different, it is not.",
      definition:
        "- A list \\(a_1, a_2, a_3, \\ldots\\) is an **AP** when \\(a_{k+1} - a_k\\) is the **same** for every \\(k\\).\n" +
        "- Check at least the first three differences, not just one.\n" +
        "- Simplify surds first: \\(\\sqrt{8} = 2\\sqrt{2}\\), \\(\\sqrt{18} = 3\\sqrt{2}\\).\n" +
        "- A **constant** list (\\(d = 0\\)) is an AP.\n" +
        "- Lists that **multiply** by a fixed number (2, 4, 8, ...) and lists of **squares** (1, 9, 25, ...) are not APs.\n" +
        "- In a situation, write the first few numbers and test them the same way.",
      formula: {
        label: "AP test",
        latex: "a_2 - a_1 = a_3 - a_2 = a_4 - a_3 = \\cdots = d",
      },
      authoredExample: {
        prompt: "Is \\(\\sqrt{5}, \\sqrt{20}, \\sqrt{45}, \\sqrt{80}, \\ldots\\) an AP? If so, write the next term.",
        steps: [
          "Simplify: \\(\\sqrt{5}, 2\\sqrt{5}, 3\\sqrt{5}, 4\\sqrt{5}\\).",
          "Each difference is \\(\\sqrt{5}\\), so it is an AP with \\(d = \\sqrt{5}\\).",
          "Next term: \\(5\\sqrt{5} = \\sqrt{125}\\).",
        ],
        answer: "Yes; next term √125 (= 5√5)",
      },
      selfCheckExample: {
        prompt: "Is \\(3, 6, 12, 24, \\ldots\\) an AP?",
        steps: [
          "Differences: 3, 6, 12. They are not equal.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Is \\(7, 7, 7, 7, \\ldots\\) an AP?", answer: "Yes, d = 0" },
        { prompt: "Is \\(2^2, 4^2, 6^2, 8^2, \\ldots\\) an AP?", answer: "No: differences 12, 20, 28" },
        { prompt: "A taxi charges ₹ 30 for the first km and ₹ 12 for each extra km. Do the fares after 1, 2, 3, ... km form an AP?", answer: "Yes: 30, 42, 54, ..., d = 12" },
        { prompt: "Each year a car loses half its value. Do its values form an AP?", answer: "No: they are halved, not reduced by a fixed amount" },
      ],
      pyqExampleId: "6c18c118-d58a-40c2-98ba-5f38f0ae7e54",
      traps: [
        {
          title: "Squares of an AP are not an AP",
          body: "1, 3, 5, 7 is an AP, but 1², 3², 5², 7² gives differences 8, 16, 24, so it is not (board 2026 MCQ).",
        },
        {
          title: "Judging by how the terms are written",
          body: "1², 5², 7², 73 looks like a list of squares, but its values 1, 25, 49, 73 differ by 24 each time, so it is an AP: work out the values before deciding (NCERT).",
        },
        {
          title: "Multiplying lists",
          body: "The air left after each stroke of a vacuum pump is a fixed fraction of what was there, so the amounts form no AP (NCERT).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-a-and-d",
      name: "First term and common difference",
      intuition:
        "The first term a is where the list starts. The common difference d is what you add each time: a later term minus the term just before it, in that order.",
      definition:
        "- **First term:** \\(a = a_1\\).\n" +
        "- **Common difference:** \\(d = a_2 - a_1\\) (later minus earlier). It can be positive, negative, zero or a fraction.\n" +
        "- Given \\(a\\) and \\(d\\), the AP is \\(a, a + d, a + 2d, a + 3d, \\ldots\\)\n" +
        "- With fractions over the same denominator, subtract the numerators. With algebraic terms, simplify the difference fully.\n" +
        "- With surds, write each term as a multiple of the same surd first.",
      formula: {
        label: "Common difference",
        latex: "d = a_2 - a_1 = a_{k+1} - a_k",
      },
      authoredExample: {
        prompt: "Find the common difference of \\(\\dfrac{1}{3y}, \\dfrac{1 - 6y}{3y}, \\dfrac{1 - 12y}{3y}, \\ldots\\)",
        steps: [
          "\\(d = \\dfrac{1 - 6y}{3y} - \\dfrac{1}{3y} = \\dfrac{-6y}{3y}\\).",
          "\\(= -2\\).",
        ],
        answer: "d = −2",
      },
      selfCheckExample: {
        prompt: "Write the first four terms of the AP with \\(a = 6\\) and \\(d = -1.5\\).",
        steps: [
          "Add \\(-1.5\\) each time.",
        ],
        answer: "6, 4.5, 3, 1.5",
      },
      practiceSet: [
        { prompt: "Find \\(a\\) and \\(d\\) for \\(-7, -3, 1, 5, \\ldots\\)", answer: "a = −7, d = 4" },
        { prompt: "Find \\(d\\) for \\(\\sqrt{3}, \\sqrt{12}, \\sqrt{27}, \\ldots\\)", answer: "√3" },
        { prompt: "Write four terms with \\(a = -3\\), \\(d = \\dfrac{1}{4}\\).", answer: "−3, −11/4, −5/2, −9/4" },
        { prompt: "Find \\(d\\) for \\(\\dfrac{5}{2}, \\dfrac{3}{2}, \\dfrac{1}{2}, \\ldots\\)", answer: "−1" },
      ],
      pyqExampleId: "1be85f0e-53a6-438f-9c95-94fcdc52bb90",
      traps: [
        {
          title: "Subtracting the wrong way round",
          body: "For 5, 1, −3, −7, ... the common difference is 1 − 5 = −4, not 4, so the assertion that it is 4 is false (board 2025 assertion-reason).",
        },
        {
          title: "Leaving x in the answer",
          body: "For 1/2x, (1 − 4x)/2x, ... the difference is −4x/2x = −2; the option −2x keeps an x that cancels (board 2024 MCQ).",
        },
        {
          title: "Surds added inside the root",
          body: "√6, √24, √54 is √6, 2√6, 3√6, so the next term is 4√6 = √96, not the option √72 (board 2023 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-three-terms",
      name: "Three terms in AP",
      intuition:
        "In three terms of an AP the middle one sits exactly halfway, so twice the middle term equals the sum of the outer two. When you choose the terms yourself, centre them on the middle term.",
      definition:
        "- \\(a\\), \\(b\\), \\(c\\) are in AP **if and only if** \\(2b = a + c\\).\n" +
        "- Given three expressions in AP with an unknown, set up \\(2 \\times \\text{middle} = \\text{first} + \\text{third}\\) and solve.\n" +
        "- To find three numbers in AP, take them as \\(a - d\\), \\(a\\), \\(a + d\\): their sum is \\(3a\\), so the sum gives \\(a\\) at once.\n" +
        "- The middle term of three numbers in AP is their sum divided by 3.\n" +
        "- After solving, write the numbers and check that the differences agree.",
      formula: {
        label: "Middle term",
        latex: "2b = a + c, \\qquad (a - d) + a + (a + d) = 3a",
      },
      authoredExample: {
        prompt: "Three numbers in AP have sum 21 and product 231. Find them.",
        steps: [
          "Take \\(a - d\\), \\(a\\), \\(a + d\\). Sum \\(3a = 21\\), so \\(a = 7\\).",
          "Product: \\(7(49 - d^2) = 231\\), so \\(49 - d^2 = 33\\) and \\(d = \\pm 4\\).",
          "The numbers are 3, 7, 11 (or 11, 7, 3).",
        ],
        answer: "3, 7, 11",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) if \\(k + 1\\), \\(3k\\) and \\(4k + 2\\) are in AP.",
        steps: [
          "\\(2(3k) = (k + 1) + (4k + 2)\\), so \\(6k = 5k + 3\\).",
        ],
        answer: "k = 3",
      },
      practiceSet: [
        { prompt: "Find \\(x\\) and \\(y\\) so that \\(x, 10, y, 24\\) are in AP.", answer: "d = 7: x = 3, y = 17" },
        { prompt: "Three numbers in AP have sum 36. Find the middle one.", answer: "12" },
        { prompt: "Find \\(m\\) if \\(2m - 1\\), \\(m + 4\\) and \\(3m + 1\\) are in AP.", answer: "2m + 8 = 5m, so m = 8/3" },
        { prompt: "If \\(a, b, c\\) are in AP with common difference \\(d\\), find \\(a + b + c\\) in terms of \\(b\\).", answer: "3b" },
      ],
      pyqExampleId: "9cf8d4d2-4dc4-4368-aafe-bb49799d1c1e",
      traps: [
        {
          title: "Unknown terms taken as a, a + d, a + 2d",
          body: "That works, but the sum then has both a and d in it. Taking a − d, a, a + d cancels d at once, which is how the sum 24, squares 194 question is meant to go (board 2024).",
        },
        {
          title: "Expanding a − 2b − c carelessly",
          body: "With b = a + d and c = a + 2d, a − 2b − c = a − 2a − 2d − a − 2d = −2a − 4d (board 2023 MCQ).",
        },
      ],
    },
  ],
};
