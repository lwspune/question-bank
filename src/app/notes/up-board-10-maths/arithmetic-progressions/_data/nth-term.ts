import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_AP_NTH_TERM_NOTE: SubtopicNote = {
  subtopicName: "nth Term of an AP",
  title: "The nth Term of an AP",
  oneLineDefinition:
    "The nth term of an AP with first term a and common difference d is a + (n − 1)d.",
  whyItMatters:
    "12 questions. Most are one-mark MCQs: find a given term of an AP, or find which term equals a given value. Three written questions link two terms, such as the 17th term exceeding the 10th by 7.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmap-nth-term",
      name: "Using a + (n − 1)d",
      intuition:
        "To reach the nth term from the first you take n − 1 steps, each of size d. So the 20th term is the first term plus 19 steps.",
      definition:
        "- \\(a_n = a + (n - 1)d\\).\n" +
        "- **A given term:** find a and d from the list, then substitute n.\n" +
        "- **Which term is a value?** Put \\(a_n\\) equal to the value and solve for n. n must be a **natural number**; if it is not, the value is not a term.\n" +
        "- A negative d makes the terms fall, and they can pass through 0 into negative values.",
      formula: {
        label: "nth term",
        latex: "a_n = a + (n - 1)d",
      },
      authoredExample: {
        prompt: "Which term of the AP 3, 8, 13, ... is 78?",
        steps: [
          "\\(a = 3\\), \\(d = 5\\).",
          "\\(3 + (n - 1)5 = 78\\), so \\((n - 1)5 = 75\\) and \\(n - 1 = 15\\).",
        ],
        answer: "The 16th term",
      },
      selfCheckExample: {
        prompt: "Find the 15th term of the AP 40, 35, 30, ...",
        steps: [
          "\\(a = 40\\), \\(d = -5\\).",
          "\\(a_{15} = 40 + 14(-5) = 40 - 70\\).",
        ],
        answer: "\\(-30\\)",
      },
      practiceSet: [
        { prompt: "Find the 12th term of 2, 9, 16, ...", answer: "79" },
        { prompt: "Find the 8th term of \\(\\dfrac{5}{2}, 2, \\dfrac{3}{2}, \\ldots\\)", answer: "\\(-1\\)" },
        { prompt: "Is 100 a term of 4, 10, 16, ...?", answer: "Yes: \\(4 + (n - 1)6 = 100\\) gives \\(n = 17\\), the 17th term" },
      ],
      pyqExampleId: "55453c2b-ad29-422d-95e4-14338530b617",
      traps: [
        {
          title: "Using nd instead of (n − 1)d",
          body: "The first term already counts as one term, so the 20th term is a + 19d, not a + 20d.",
        },
        {
          title: "Losing the sign of d",
          body: "For 21, 18, 15, d = −3. Multiplying (n − 1) by −3 changes the sign; keep the bracket until you have simplified.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmap-two-terms",
      name: "Finding the AP from two facts",
      intuition:
        "The difference between two terms of an AP is just a number of steps of size d, because the first term cancels. That one line usually gives d straight away.",
      definition:
        "- \\(a_m - a_k = (m - k)d\\): the 17th term minus the 10th is \\(7d\\).\n" +
        "- Given two terms, such as \\(a_3\\) and \\(a_7\\), write \\(a + 2d\\) and \\(a + 6d\\), and solve the pair.\n" +
        "- Once a and d are known, write the AP as \\(a, a + d, a + 2d, \\ldots\\)",
      formula: {
        label: "Two terms of an AP",
        latex: "a_m - a_k = (m - k)\\,d",
      },
      authoredExample: {
        prompt: "The 4th term of an AP is 11 and its 9th term is 26. Find the AP.",
        steps: [
          "\\(a_9 - a_4 = 5d = 15\\), so \\(d = 3\\).",
          "\\(a + 3d = 11\\), so \\(a = 2\\).",
        ],
        answer: "2, 5, 8, 11, ...",
      },
      practiceSet: [
        { prompt: "The 12th term of an AP exceeds the 5th by 21. Find d.", answer: "3" },
        { prompt: "An AP has \\(a_2 = 7\\) and \\(a_6 = 19\\). Find \\(a_{10}\\).", answer: "\\(d = 3\\), \\(a = 4\\), \\(a_{10} = 31\\)" },
      ],
      pyqExampleId: "34d81e1d-0dad-4138-a879-a3f8e81323bb",
      traps: [
        {
          title: "Counting the gap wrongly",
          body: "From the 10th to the 17th term is 17 − 10 = 7 steps, not 8. Subtract the positions.",
        },
      ],
    },
  ],
};
