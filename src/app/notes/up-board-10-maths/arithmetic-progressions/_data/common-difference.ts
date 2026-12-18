import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_AP_COMMON_DIFFERENCE_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Progressions and Common Difference",
  title: "Arithmetic Progressions and the Common Difference",
  oneLineDefinition:
    "An arithmetic progression is a list in which each term is the one before it plus a fixed number, the common difference d.",
  whyItMatters:
    "1 question, a one-mark MCQ asking for the common difference of an AP whose terms contain a surd. The idea is used on every other page of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmap-common-difference",
      name: "Finding d and testing for an AP",
      intuition:
        "Walk along the list and ask how much you add to get from one term to the next. If the answer is the same every time, the list is an AP and that amount is d.",
      definition:
        "- **AP:** \\(a, a + d, a + 2d, a + 3d, \\ldots\\); \\(a\\) is the **first term**, \\(d\\) the **common difference**.\n" +
        "- \\(d = a_2 - a_1 = a_3 - a_2 = \\cdots\\) (a later term minus the one just before it).\n" +
        "- \\(d\\) can be positive, negative, zero, a fraction or a surd.\n" +
        "- **Test:** a list is an AP only if every difference \\(a_{k+1} - a_k\\) is the same.",
      formula: {
        label: "Common difference",
        latex: "d = a_{k+1} - a_k",
      },
      authoredExample: {
        prompt: "Is \\(\\sqrt{3}, 2\\sqrt{3}, 3\\sqrt{3}, \\ldots\\) an AP? If so, find d.",
        steps: [
          "\\(2\\sqrt{3} - \\sqrt{3} = \\sqrt{3}\\) and \\(3\\sqrt{3} - 2\\sqrt{3} = \\sqrt{3}\\).",
          "The differences are equal.",
        ],
        answer: "Yes, \\(d = \\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "Find d for \\(-5, -1, 3, 7, \\ldots\\)", answer: "4" },
        { prompt: "Find d for \\(\\dfrac{1}{3}, \\dfrac{5}{3}, 3, \\ldots\\)", answer: "\\(\\dfrac{4}{3}\\)" },
        { prompt: "Is \\(1, 4, 9, 16, \\ldots\\) an AP?", answer: "No: the differences 3, 5, 7 are not equal" },
      ],
      pyqExampleId: "3fde2089-87ac-403a-8212-f7278d2139cc",
      traps: [
        {
          title: "Subtracting the wrong way",
          body: "d is a term minus the term BEFORE it. For 10, 7, 4, the difference is 7 − 10 = −3, not +3.",
        },
      ],
    },
  ],
};
