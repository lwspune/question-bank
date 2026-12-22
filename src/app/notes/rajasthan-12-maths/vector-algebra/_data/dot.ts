import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_VA_DOT_NOTE: SubtopicNote = {
  subtopicName: "Scalar (Dot) Product and Projection",
  title: "Scalar (Dot) Product and Projection",
  oneLineDefinition:
    "Multiplying two vectors by the dot rule gives a single number, length times length times the cosine of the angle they make, and from it come that angle and the projection of one vector on the other.",
  whyItMatters:
    "6 questions, the most in this chapter: two in 2023, three in 2025 and one in 2026. Four ask for the angle between two vectors: an MCQ in 2023 and in 2025, and a one-line answer in 2023 and in 2026, where the 2026 one repeats the numbers of the 2023 MCQ. The 2025 paper also asked, as a Section B answer, for two equal magnitudes from a given dot product, and gave a blank on the projection of a vector on the x-axis.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmva-dotrule",
      name: "The scalar product and its two forms",
      intuition:
        "The dot product asks how much two arrows agree in direction. Lined up, the answer is the full product of their lengths; at right angles it is zero; facing opposite ways it is negative. Its other form, multiply matching components and add, is the quick way to work it out.",
      definition:
        "- For non-zero vectors at angle \\(\\theta\\), with \\(0 \\le \\theta \\le \\pi\\): \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta\\). The result is a **real number**, not a vector.\n" +
        "- Because \\(\\hat{i} \\cdot \\hat{i} = \\hat{j} \\cdot \\hat{j} = \\hat{k} \\cdot \\hat{k} = 1\\) and \\(\\hat{i} \\cdot \\hat{j} = \\hat{j} \\cdot \\hat{k} = \\hat{k} \\cdot \\hat{i} = 0\\), in components \\(\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 + a_3b_3\\).\n" +
        "- \\(\\vec{a} \\cdot \\vec{b} = 0\\) for non-zero vectors exactly when \\(\\vec{a} \\perp \\vec{b}\\).\n" +
        "- \\(\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}\\), and \\(\\vec{a} \\cdot (\\vec{b} + \\vec{c}) = \\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}\\).\n" +
        "- A vector with itself: \\(\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2\\).\n" +
        "- The formula works both ways: given any three of \\(\\vec{a} \\cdot \\vec{b}\\), \\(|\\vec{a}|\\), \\(|\\vec{b}|\\) and \\(\\theta\\), you can find the fourth.",
      formula: {
        label: "Scalar product",
        latex: "\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1b_1 + a_2b_2 + a_3b_3",
      },
      authoredExample: {
        prompt: "If \\(|\\vec{a}| = 4\\), \\(\\vec{a} \\cdot \\vec{b} = 6\\sqrt{2}\\) and the angle between the vectors is \\(\\dfrac{\\pi}{4}\\), find \\(|\\vec{b}|\\).",
        steps: [
          "\\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta\\).",
          "\\(6\\sqrt{2} = 4 \\times |\\vec{b}| \\times \\dfrac{1}{\\sqrt{2}} = 2\\sqrt{2}\\,|\\vec{b}|\\).",
          "Divide by \\(2\\sqrt{2}\\).",
        ],
        answer: "\\(|\\vec{b}| = 3\\)",
      },
      selfCheckExample: {
        prompt: "Find \\((2\\hat{i} + 5\\hat{j} - \\hat{k}) \\cdot (4\\hat{i} - \\hat{j} + 3\\hat{k})\\). What does the answer tell you?",
        steps: ["Multiply matching components and add: \\(8 - 5 - 3\\)."],
        answer: "0, so the two vectors are perpendicular",
      },
      practiceSet: [
        { prompt: "Find \\(\\lambda\\) so that \\(\\lambda\\hat{i} + 2\\hat{j} + \\hat{k}\\) is perpendicular to \\(3\\hat{i} - \\hat{j} + 4\\hat{k}\\).", answer: "\\(\\lambda = -\\dfrac{2}{3}\\), from \\(3\\lambda - 2 + 4 = 0\\)" },
        { prompt: "Find \\(\\vec{a} \\cdot \\vec{a}\\) for \\(\\vec{a} = 2\\hat{i} - 6\\hat{j} + 3\\hat{k}\\).", answer: "49, which is \\(|\\vec{a}|^2\\) with \\(|\\vec{a}| = 7\\)" },
      ],
      pyqExampleId: "b34136aa-c8d6-4331-9318-8481ce8e3039",
      traps: [
        {
          title: "Giving a vector as the dot product",
          body: "\\((2\\hat{i}) \\cdot (3\\hat{i})\\) is the number 6, not \\(6\\hat{i}\\). A dot product never carries i, j or k in its answer.",
        },
        {
          title: "Two values for a magnitude",
          body: "When you reach \\(|\\vec{a}|^2 = 9\\), the magnitude is 3, not \\(\\pm 3\\). A length is never negative, so keep only the positive root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-between",
      name: "Angle between two vectors",
      intuition:
        "Rearrange the dot product formula and the cosine of the angle is the dot product shared out over the two lengths. Whether the question gives you components or gives the lengths and the dot product straight away, the last line is the same division.",
      definition:
        "- \\(\\cos\\theta = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\), so \\(\\theta = \\cos^{-1}\\left(\\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\right)\\), with \\(0 \\le \\theta \\le \\pi\\).\n" +
        "- From components: work out the dot product and both magnitudes, then divide.\n" +
        "- From given values: put the given dot product and lengths straight into the formula.\n" +
        "- \\(\\dfrac{1}{2}\\), \\(\\dfrac{1}{\\sqrt{2}}\\), \\(\\dfrac{\\sqrt{3}}{2}\\) give \\(\\dfrac{\\pi}{3}\\), \\(\\dfrac{\\pi}{4}\\), \\(\\dfrac{\\pi}{6}\\). Any other value is left as \\(\\cos^{-1}\\) of the fraction.\n" +
        "- A negative cosine means the angle is obtuse.",
      formula: {
        label: "Angle between two vectors",
        latex: "\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the angle between \\(\\hat{i} - \\hat{j} + 2\\hat{k}\\) and \\(2\\hat{i} + \\hat{j} + \\hat{k}\\).",
        steps: [
          "Dot product: \\((1)(2) + (-1)(1) + (2)(1) = 3\\).",
          "Magnitudes: \\(\\sqrt{1 + 1 + 4} = \\sqrt{6}\\) and \\(\\sqrt{4 + 1 + 1} = \\sqrt{6}\\).",
          "\\(\\cos\\theta = \\dfrac{3}{\\sqrt{6} \\times \\sqrt{6}} = \\dfrac{3}{6} = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(\\theta = \\dfrac{\\pi}{3}\\)",
      },
      selfCheckExample: {
        prompt: "\\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 3\\) and \\(\\vec{a} \\cdot \\vec{b} = -3\\). Find the angle between \\(\\vec{a}\\) and \\(\\vec{b}\\).",
        steps: ["\\(\\cos\\theta = \\dfrac{-3}{2 \\times 3} = -\\dfrac{1}{2}\\), an obtuse angle."],
        answer: "\\(\\theta = \\dfrac{2\\pi}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between \\(4\\hat{i} - 3\\hat{j}\\) and \\(3\\hat{i} + 4\\hat{k}\\).", answer: "\\(\\cos^{-1}\\dfrac{12}{25}\\), since the dot product is 12 and both lengths are 5" },
        { prompt: "\\(|\\vec{a}| = 3\\), \\(|\\vec{b}| = 2\\) and \\(\\vec{a} \\cdot \\vec{b} = 3\\sqrt{3}\\). Find the angle between them.", answer: "\\(\\dfrac{\\pi}{6}\\), since \\(\\cos\\theta = \\dfrac{\\sqrt{3}}{2}\\)" },
      ],
      pyqExampleId: "d4b62409-222a-4f86-9847-303df13d2157",
      traps: [
        {
          title: "Stopping at the cosine",
          body: "\\(\\cos\\theta = \\dfrac{1}{2}\\) is not the answer to \"find the angle\". Finish with \\(\\theta = \\dfrac{\\pi}{3}\\); the last line carries the mark.",
        },
        {
          title: "Adding the lengths underneath",
          body: "The denominator is the product \\(|\\vec{a}| \\times |\\vec{b}|\\), not the sum. Lengths 2 and 3 give 6 underneath, not 5.",
        },
        {
          title: "Unequal magnitudes",
          body: "Work out both lengths separately. Two vectors can look alike and still have different magnitudes, and using one length twice gives the wrong cosine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-shadowline",
      name: "Projection of a vector on a line or a vector",
      intuition:
        "Hold one vector against the line of another and drop a perpendicular from its tip. The piece of the line you cut off is the projection: how far the first vector reaches in the second one's direction. Only the direction of the second vector matters, so it is turned into a unit vector first.",
      definition:
        "- If \\(\\hat{p}\\) is the unit vector along a line, the projection of \\(\\vec{a}\\) on the line is \\(\\vec{a} \\cdot \\hat{p}\\).\n" +
        "- The projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) is \\(\\vec{a} \\cdot \\hat{b} = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}\\). Divide by the length of the vector projected **on**.\n" +
        "- It equals \\(|\\vec{a}|\\cos\\theta\\), so it is negative for an obtuse angle and 0 for perpendicular vectors.\n" +
        "- On the x, y and z axes the unit vectors are \\(\\hat{i}, \\hat{j}, \\hat{k}\\), so the projection on an axis is the matching component.\n" +
        "- The **projection vector** of \\(\\vec{a}\\) on \\(\\vec{b}\\) is \\((\\vec{a} \\cdot \\hat{b})\\,\\hat{b}\\); the projection itself is a number.",
      formula: {
        label: "Projection of a on b",
        latex: "\\text{projection of } \\vec{a} \\text{ on } \\vec{b} = \\vec{a} \\cdot \\hat{b} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the projection of \\(\\vec{a} = 3\\hat{i} + \\hat{j} - \\hat{k}\\) on \\(\\vec{b} = 2\\hat{i} - 2\\hat{j} + \\hat{k}\\).",
        steps: [
          "\\(\\vec{a} \\cdot \\vec{b} = 6 - 2 - 1 = 3\\).",
          "\\(|\\vec{b}| = \\sqrt{4 + 4 + 1} = 3\\).",
          "Projection \\(= \\dfrac{3}{3}\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "Find the projection of \\(\\hat{i} + 3\\hat{j} + 2\\hat{k}\\) on \\(\\hat{i} + \\hat{j}\\).",
        steps: ["Dot product \\(1 + 3 + 0 = 4\\); the length of \\(\\hat{i} + \\hat{j}\\) is \\(\\sqrt{2}\\)."],
        answer: "\\(\\dfrac{4}{\\sqrt{2}} = 2\\sqrt{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the projection of \\(2\\hat{i} + 3\\hat{j}\\) on \\(4\\hat{i} - 3\\hat{k}\\).", answer: "\\(\\dfrac{8}{5}\\)" },
        { prompt: "Non-zero vectors \\(\\vec{a}\\) and \\(\\vec{b}\\) are perpendicular. What is the projection of \\(\\vec{a}\\) on \\(\\vec{b}\\)?", answer: "0" },
      ],
      pyqExampleId: "c3093384-dd60-4f17-bc8c-cf91131c3e6b",
      traps: [
        {
          title: "The wrong length underneath",
          body: "The projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) is divided by \\(|\\vec{b}|\\). Dividing by \\(|\\vec{a}|\\) gives the projection of \\(\\vec{b}\\) on \\(\\vec{a}\\) instead.",
        },
        {
          title: "A vector in a number's blank",
          body: "The projection on an axis is a number, the matching component. Writing a vector such as \\(4\\hat{j}\\) in place of the number 4 loses the mark.",
        },
      ],
    },
  ],
};
