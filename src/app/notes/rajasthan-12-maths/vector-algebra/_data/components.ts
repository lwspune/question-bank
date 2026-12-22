import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_VA_COMPONENTS_NOTE: SubtopicNote = {
  subtopicName: "Components and Direction Cosines",
  title: "Components and Direction Cosines",
  oneLineDefinition:
    "A vector in space is so many i, so many j and so many k; its components divided by its length are its direction cosines, which are also the components of its unit vector.",
  whyItMatters:
    "3 questions, all Section A parts: a 2025 MCQ on the direction cosines of a vector, and in 2026 an MCQ on a unit vector and a blank asking for the vector from one point to another.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmva-cosines",
      name: "Direction cosines, direction ratios and the unit vector",
      intuition:
        "A vector's components say how far it runs along each axis. Shrink the vector to length 1 and those three numbers become the cosines of the angles it makes with the axes. That shrunken vector is the unit vector, so finding direction cosines and finding the unit vector are the same piece of work.",
      definition:
        "- For \\(\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}\\), the **scalar components** are \\(a_1, a_2, a_3\\) and the **vector components** are \\(a_1\\hat{i}, a_2\\hat{j}, a_3\\hat{k}\\).\n" +
        "- If \\(\\vec{a}\\) makes angles \\(\\alpha, \\beta, \\gamma\\) with the x, y and z axes, its **direction cosines** are \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\).\n" +
        "- They are found by dividing each component by the magnitude: \\(l = \\dfrac{a_1}{|\\vec{a}|}\\), \\(m = \\dfrac{a_2}{|\\vec{a}|}\\), \\(n = \\dfrac{a_3}{|\\vec{a}|}\\), and always \\(l^2 + m^2 + n^2 = 1\\).\n" +
        "- Any three numbers in the ratio \\(l : m : n\\), such as the components themselves, are **direction ratios**.\n" +
        "- The **unit vector** along \\(\\vec{a}\\) is \\(\\hat{a} = \\dfrac{\\vec{a}}{|\\vec{a}|} = l\\hat{i} + m\\hat{j} + n\\hat{k}\\).",
      formula: {
        label: "Direction cosines and the unit vector",
        latex: "l = \\frac{a_1}{|\\vec{a}|},\\; m = \\frac{a_2}{|\\vec{a}|},\\; n = \\frac{a_3}{|\\vec{a}|}, \\quad \\hat{a} = l\\hat{i} + m\\hat{j} + n\\hat{k}",
        symbols: [
          { symbol: "\\(l, m, n\\)", meaning: "cosines of the angles the vector makes with the x, y and z axes" },
          { symbol: "\\(|\\vec{a}|\\)", meaning: "the magnitude of the vector" },
        ],
      },
      authoredExample: {
        prompt: "Find the direction cosines of \\(\\vec{v} = 4\\hat{i} - 4\\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(|\\vec{v}| = \\sqrt{16 + 16 + 4} = \\sqrt{36} = 6\\).",
          "Divide each component by 6: \\(l = \\dfrac{4}{6} = \\dfrac{2}{3}\\), \\(m = -\\dfrac{2}{3}\\), \\(n = \\dfrac{2}{6} = \\dfrac{1}{3}\\).",
          "Check: \\(\\dfrac{4}{9} + \\dfrac{4}{9} + \\dfrac{1}{9} = 1\\).",
        ],
        answer: "\\(\\dfrac{2}{3}, -\\dfrac{2}{3}, \\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the unit vector in the direction of \\(\\vec{w} = 12\\hat{i} - 3\\hat{j} + 4\\hat{k}\\).",
        steps: ["\\(|\\vec{w}| = \\sqrt{144 + 9 + 16} = \\sqrt{169} = 13\\)."],
        answer: "\\(\\dfrac{12}{13}\\hat{i} - \\dfrac{3}{13}\\hat{j} + \\dfrac{4}{13}\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Can \\(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{2}\\) be the direction cosines of a vector?", answer: "No: \\(\\dfrac{1}{4} + \\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{3}{4}\\), not 1" },
        { prompt: "A vector makes equal angles with all three axes. Find its direction cosines.", answer: "\\(\\pm\\dfrac{1}{\\sqrt{3}}\\) each, since \\(3l^2 = 1\\)" },
        { prompt: "Find the angle that \\(\\hat{i} + \\hat{j} + \\sqrt{2}\\hat{k}\\) makes with the z-axis.", answer: "\\(\\dfrac{\\pi}{4}\\), since \\(n = \\dfrac{\\sqrt{2}}{2} = \\dfrac{1}{\\sqrt{2}}\\)" },
      ],
      pyqExampleId: "ec642c2e-5dd1-4729-a19a-64b8e0226207",
      traps: [
        {
          title: "Picking the direction ratios",
          body: "An option that simply repeats the components gives direction ratios, not direction cosines. Cosines are the components divided by the length, and their squares add up to 1.",
        },
        {
          title: "Dividing by the square of the length",
          body: "The divisor is \\(|\\vec{a}|\\), the square root of the sum of squares. Dividing by the sum of squares itself (36 instead of 6 for the worked example) gives numbers whose squares do not add up to 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-pqarrow",
      name: "The vector joining two points",
      intuition:
        "To get from P to Q you must cover the change in each coordinate. So the vector from P to Q is simply Q's coordinates minus P's, one at a time. Its length is then the distance between the two points.",
      definition:
        "- For \\(P(x_1, y_1, z_1)\\) and \\(Q(x_2, y_2, z_2)\\): \\(\\overrightarrow{PQ} = \\overrightarrow{OQ} - \\overrightarrow{OP} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}\\).\n" +
        "- Directed **from P to Q** means end point minus starting point.\n" +
        "- \\(|\\overrightarrow{PQ}| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}\\), the distance PQ.\n" +
        "- The reverse vector is the negative: \\(\\overrightarrow{QP} = -\\overrightarrow{PQ}\\).",
      formula: {
        label: "Vector from P to Q",
        latex: "\\overrightarrow{PQ} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}",
      },
      authoredExample: {
        prompt: "Find the vector from \\(P(-1, 4, 2)\\) to \\(Q(3, 1, -2)\\) and its magnitude.",
        steps: [
          "Q minus P: \\((3 + 1)\\hat{i} + (1 - 4)\\hat{j} + (-2 - 2)\\hat{k} = 4\\hat{i} - 3\\hat{j} - 4\\hat{k}\\).",
          "Magnitude: \\(\\sqrt{16 + 9 + 16} = \\sqrt{41}\\).",
        ],
        answer: "\\(\\overrightarrow{PQ} = 4\\hat{i} - 3\\hat{j} - 4\\hat{k}\\), \\(|\\overrightarrow{PQ}| = \\sqrt{41}\\)",
      },
      selfCheckExample: {
        prompt: "Write the vector from \\(A(5, 0, -3)\\) to \\(B(2, 2, 1)\\).",
        steps: ["B minus A, one coordinate at a time: \\(2 - 5\\), \\(2 - 0\\), \\(1 + 3\\)."],
        answer: "\\(-3\\hat{i} + 2\\hat{j} + 4\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the distance between the points \\((1, -2, 3)\\) and \\((3, 0, 2)\\).", answer: "3, since the joining vector is \\(2\\hat{i} + 2\\hat{j} - \\hat{k}\\)" },
        { prompt: "If \\(\\overrightarrow{AB} = 2\\hat{i} - \\hat{j} + 6\\hat{k}\\), write \\(\\overrightarrow{BA}\\).", answer: "\\(-2\\hat{i} + \\hat{j} - 6\\hat{k}\\)" },
      ],
      pyqExampleId: "5299c435-9523-4cd5-824c-ef46f599f994",
      traps: [
        {
          title: "Start minus end",
          body: "Subtracting the end point from the start point gives \\(\\overrightarrow{QP}\\), with every sign reversed. For a vector from P to Q, always take Q minus P.",
        },
        {
          title: "A blank coordinate",
          body: "When a point has a zero coordinate, such as \\((4, 1, 0)\\), still subtract it in that place. Skipping it shifts the numbers into the wrong components.",
        },
      ],
    },
  ],
};
