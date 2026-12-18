import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_AP_SUM_NOTE: SubtopicNote = {
  subtopicName: "Sum of First n Terms of an AP",
  title: "The Sum of the First n Terms of an AP",
  oneLineDefinition:
    "The sum of the first n terms of an AP is n/2 times (2a + (n − 1)d), or n/2 times (first term + last term).",
  whyItMatters:
    "10 questions, every one a written answer worth several marks. Some ask for a sum or the number of terms; others give two sums, such as the first 7 and the first 17, and ask for a, d or the sum of n terms.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmap-sum",
      name: "Finding a sum or the number of terms",
      intuition:
        "Pair the first term with the last, the second with the second last, and so on: every pair has the same total. There are n/2 such pairs, which is where the formula comes from.",
      definition:
        "- \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\) when a and d are known.\n" +
        "- \\(S_n = \\dfrac{n}{2}(a + l)\\) when the **last term** l is known.\n" +
        "- **Number of terms** from the last term: \\(l = a + (n - 1)d\\).\n" +
        "- **How many terms give a sum?** Put \\(S_n\\) equal to the sum; it gives a quadratic in n. Keep the natural-number root.\n" +
        "- If the nth term is given by a rule like \\(a_n = 3 + 2n\\), find \\(a_1\\) and \\(d = a_2 - a_1\\) first.",
      formula: {
        label: "Sum of n terms",
        latex: "S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right] = \\frac{n}{2}(a + l)",
      },
      authoredExample: {
        prompt: "Find the sum of the first 20 terms of the AP 7, 11, 15, ...",
        steps: [
          "\\(a = 7\\), \\(d = 4\\), \\(n = 20\\).",
          "\\(S_{20} = \\dfrac{20}{2}[14 + 19 \\times 4] = 10 \\times 90\\).",
        ],
        answer: "900",
      },
      selfCheckExample: {
        prompt: "How many terms of 9, 17, 25, ... must be taken to give a sum of 636?",
        steps: [
          "\\(\\dfrac{n}{2}[18 + (n - 1)8] = 636\\), so \\(n(4n + 5) = 636\\).",
          "\\(4n^2 + 5n - 636 = 0\\), that is \\((n - 12)(4n + 53) = 0\\).",
          "n must be a natural number.",
        ],
        answer: "12 terms",
      },
      practiceSet: [
        { prompt: "Find the sum 2 + 5 + 8 + ... + 59.", answer: "20 terms, sum \\(10 \\times 61 = 610\\)" },
        { prompt: "Find the sum of the first 15 terms of 6, 2, \\(-2\\), ...", answer: "\\(-330\\)" },
        { prompt: "Find the sum of the first 10 terms of the list with \\(a_n = 4n - 1\\).", answer: "\\(a = 3\\), \\(l = 39\\), sum 210" },
      ],
      pyqExampleId: "e2922e86-48f3-44da-9a82-1d360a73a505",
      traps: [
        {
          title: "Negative n",
          body: "A quadratic in n can give a negative root. The number of terms is a natural number, so reject it and say why.",
        },
        {
          title: "Using l when it is not the nth term",
          body: "n/2 (a + l) needs l to be the last of the n terms you are adding. If l belongs to a different n, use the other formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmap-sum-conditions",
      name: "From given sums to a, d and the nth term",
      intuition:
        "Each given sum is one equation in a and d. Two sums give two equations, and the pair solves like any linear equations. A formula for the sum also hides every term: the nth term is what the sum grows by when you add it.",
      definition:
        "- Write each given sum with \\(S_n = \\dfrac{n}{2}[2a + (n - 1)d]\\) and simplify: \\(S_7 = 49\\) gives \\(a + 3d = 7\\).\n" +
        "- Solve the two equations for a and d, then write \\(S_n\\) in terms of n if asked.\n" +
        "- If \\(S_n\\) is given as a formula, \\(a_n = S_n - S_{n-1}\\) and \\(a_1 = S_1\\).",
      formula: {
        label: "nth term from the sum",
        latex: "a_n = S_n - S_{n-1}",
      },
      authoredExample: {
        prompt: "The sum of the first 5 terms of an AP is 40 and the sum of the first 10 terms is 155. Find a and d.",
        steps: [
          "\\(S_5 = \\dfrac{5}{2}(2a + 4d) = 40\\) gives \\(a + 2d = 8\\).",
          "\\(S_{10} = 5(2a + 9d) = 155\\) gives \\(2a + 9d = 31\\).",
          "Double the first and subtract: \\(5d = 15\\), \\(d = 3\\), \\(a = 2\\).",
        ],
        answer: "\\(a = 2, d = 3\\)",
      },
      practiceSet: [
        { prompt: "The sum of the first n terms of an AP is \\(2n^2 + n\\). Find its 10th term.", answer: "\\(S_{10} - S_9 = 210 - 171 = 39\\)" },
        { prompt: "If \\(S_n = n^2 + 2n\\), find the first term and d.", answer: "\\(a = 3\\), \\(d = 2\\)" },
      ],
      pyqExampleId: "f9a10569-066b-42da-94dd-f22ee60822bb",
      traps: [
        {
          title: "Dividing only one side",
          body: "From (7/2)(2a + 6d) = 49, multiply both sides by 2/7 to get 2a + 6d = 14, then halve to a + 3d = 7. Each step must reach both sides.",
        },
        {
          title: "Taking Sₙ as the nth term",
          body: "Sₙ is the total of n terms. The nth term alone is Sₙ minus Sₙ₋₁.",
        },
      ],
    },
  ],
};
