import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_AP_DIFFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Progressions and Common Difference",
  title: "Spotting an AP and Its Common Difference",
  oneLineDefinition:
    "A list of numbers is an arithmetic progression when the same number d is added to each term to get the next one; d is called the common difference.",
  whyItMatters:
    "6 questions, at least one in every paper from 2023 to 2026. Two were 2-mark written answers: check whether a list is an AP (2023) and write the next two terms of an AP (2024). The other four were one-mark parts: the common difference as a blank (2025 and 2026) and true or false on whether a list is an AP (2025 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmap-check-ap",
      name: "Checking whether a list is an AP",
      intuition:
        "Take each term away from the one after it. If you get the same answer every time, the list goes up (or down) in equal steps, and it is an AP. One different answer is enough to say it is not.",
      definition:
        "- A list \\(a_1, a_2, a_3, \\ldots\\) is an **AP** when \\(a_2 - a_1 = a_3 - a_2 = a_4 - a_3 = \\cdots\\)\n" +
        "- Work out at least **three** differences, not one.\n" +
        "- The common difference can be **positive** (terms rise), **negative** (terms fall) or **zero** (all terms equal).\n" +
        "- A list that **multiplies** by the same number each time, such as 3, 6, 12, is not an AP.\n" +
        "- In a written answer, show each difference and end with a sentence: \"so it is an AP with \\(d = \\ldots\\)\".",
      formula: {
        label: "AP test",
        latex: "a_2 - a_1 = a_3 - a_2 = a_4 - a_3 = d",
      },
      authoredExample: {
        prompt: "Check whether \\(11, 8, 5, 2, \\ldots\\) is an AP.",
        steps: [
          "\\(8 - 11 = -3\\)",
          "\\(5 - 8 = -3\\)",
          "\\(2 - 5 = -3\\)",
          "Every difference is \\(-3\\).",
        ],
        answer: "Yes, it is an AP with \\(d = -3\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(3, 5, 8, 12, \\ldots\\) an AP?",
        steps: [
          "The differences are \\(5 - 3 = 2\\), \\(8 - 5 = 3\\) and \\(12 - 8 = 4\\).",
          "They are not equal.",
        ],
        answer: "No, it is not an AP",
      },
      practiceSet: [
        { prompt: "Is \\(6, 6, 6, 6, \\ldots\\) an AP?", answer: "Yes, every difference is 0, so \\(d = 0\\)" },
        { prompt: "True or False: \\(3, 9, 27, 81, \\ldots\\) is an AP.", answer: "False: the differences 6 and 18 are not equal" },
        { prompt: "Is \\(-10, -6, -2, 2, \\ldots\\) an AP?", answer: "Yes, every difference is 4, so \\(d = 4\\)" },
      ],
      pyqExampleId: "fc44a464-d119-4c94-85c7-e9abd6d26172",
      traps: [
        {
          title: "Checking only one difference",
          body: "\\(1, 3, 5, 9\\) starts like an AP, but its third difference is 4, not 2. Work out at least three differences before you say yes.",
        },
        {
          title: "Thinking a falling list cannot be an AP",
          body: "\\(30, 25, 20, 15\\) goes down by 5 each time. Equal steps down still make an AP, with a negative \\(d = -5\\).",
        },
        {
          title: "Writing only \"Yes\" in a written answer",
          body: "A 2-mark \"check whether\" question wants the differences written out and a closing line naming d. A bare yes or no loses most of the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmap-find-d",
      name: "Finding d and building the AP",
      intuition:
        "Once you know where the list starts (a) and the step (d), you know the whole AP: keep adding d. To find d, take any term away from the term just after it.",
      definition:
        "- **First term:** \\(a = a_1\\).\n" +
        "- **Common difference:** \\(d = a_2 - a_1\\): the later term minus the earlier one.\n" +
        "- With fractions over the same denominator, subtract the numerators.\n" +
        "- Given \\(a\\) and \\(d\\), the AP is \\(a, a + d, a + 2d, a + 3d, \\ldots\\)\n" +
        "- To fill a gap between two known terms, count the steps between them and share the difference equally.",
      formula: {
        label: "Common difference",
        latex: "d = a_{k+1} - a_k",
      },
      authoredExample: {
        prompt: "Write the first four terms of the AP whose first term is 8 and common difference is \\(-3\\).",
        steps: [
          "\\(a = 8\\)",
          "\\(a + d = 8 - 3 = 5\\)",
          "\\(a + 2d = 8 - 6 = 2\\)",
          "\\(a + 3d = 8 - 9 = -1\\)",
        ],
        answer: "\\(8, 5, 2, -1\\)",
      },
      selfCheckExample: {
        prompt: "Find the first term and the common difference of \\(-\\dfrac{1}{3}, \\dfrac{2}{3}, \\dfrac{5}{3}, \\ldots\\)",
        steps: [
          "\\(a = -\\dfrac{1}{3}\\)",
          "\\(d = \\dfrac{2}{3} - \\left(-\\dfrac{1}{3}\\right) = \\dfrac{3}{3} = 1\\)",
        ],
        answer: "\\(a = -\\dfrac{1}{3}\\), \\(d = 1\\)",
      },
      practiceSet: [
        { prompt: "Find the common difference of \\(0.6, 1.0, 1.4, 1.8, \\ldots\\)", answer: "\\(0.4\\)" },
        { prompt: "Find the common difference of \\(\\sqrt{2}, 3\\sqrt{2}, 5\\sqrt{2}, \\ldots\\)", answer: "\\(2\\sqrt{2}\\)" },
        { prompt: "Fill the two gaps so that the list is an AP: \\(\\square, 13, \\square, 25\\)", answer: "From 13 to 25 is two steps, so \\(d = 6\\): the list is 7, 13, 19, 25" },
      ],
      pyqExampleId: "044dabca-faa9-4d14-93b3-4cb3714d2eee",
      traps: [
        {
          title: "Subtracting the wrong way round",
          body: "For \\(20, 14, 8, \\ldots\\) the common difference is \\(14 - 20 = -6\\). Taking the first term from the second gives the sign; \\(20 - 14 = 6\\) is wrong.",
        },
        {
          title: "Dropping a minus with fractions",
          body: "For \\(\\dfrac{7}{5}, \\dfrac{4}{5}, \\dfrac{1}{5}, \\ldots\\) the common difference is \\(\\dfrac{4}{5} - \\dfrac{7}{5} = -\\dfrac{3}{5}\\), not \\(\\dfrac{3}{5}\\). A blank asking for d wants the sign too.",
        },
        {
          title: "Adding d one time too many",
          body: "The first term is \\(a\\) itself. The fourth term is \\(a + 3d\\), so a list written from a and d has one fewer d than its position.",
        },
      ],
    },
  ],
};
