import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_VA_COMPONENTS_NOTE: SubtopicNote = {
  subtopicName: "Components and Direction Cosines",
  title: "Components and Direction Cosines",
  oneLineDefinition:
    "A vector in space is written as so many i, so many j and so many k; dividing those components by its length gives its direction cosines.",
  whyItMatters:
    "2 questions, both 2-mark answers: the unit vector along PQ for two given points (2025), and a vector of magnitude 7 units in the direction of i − 2j (2026). The second answer is 7 times the unit vector, (7/√5)i − (14/√5)j.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmva-resize",
      name: "Component form, direction cosines and a vector of given length",
      intuition:
        "The three components tell you how far to go along x, along y and along z. Divide them by the length and you get a unit vector pointing the same way. Stretch that unit vector by any number r and you have a vector of length r in that direction.",
      definition:
        "- The point \\(P(x, y, z)\\) has position vector \\(\\overrightarrow{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\). Here \\(x, y, z\\) are the **scalar components** and \\(x\\hat{i}, y\\hat{j}, z\\hat{k}\\) the **vector components**.\n" +
        "- For \\(\\vec{a} = a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}\\) of length \\(r\\), the **direction cosines** are \\(l = \\dfrac{a_1}{r}\\), \\(m = \\dfrac{a_2}{r}\\), \\(n = \\dfrac{a_3}{r}\\), with \\(l^2 + m^2 + n^2 = 1\\). The components \\(a_1, a_2, a_3\\) are **direction ratios**.\n" +
        "- The unit vector along \\(\\vec{a}\\) is \\(l\\hat{i} + m\\hat{j} + n\\hat{k} = \\dfrac{\\vec{a}}{|\\vec{a}|}\\).\n" +
        "- A vector of magnitude \\(r\\) in the direction of \\(\\vec{a}\\) is \\(r\\hat{a} = \\dfrac{r}{|\\vec{a}|}\\vec{a}\\). In the opposite direction it is \\(-r\\hat{a}\\).",
      formula: {
        label: "Direction cosines and a vector of length r",
        latex: "l = \\frac{a_1}{|\\vec{a}|},\\; m = \\frac{a_2}{|\\vec{a}|},\\; n = \\frac{a_3}{|\\vec{a}|}, \\quad \\text{vector of length } r = r\\,\\hat{a}",
        symbols: [
          { symbol: "\\(l, m, n\\)", meaning: "cosines of the angles the vector makes with the x, y and z axes" },
          { symbol: "\\(\\hat{a}\\)", meaning: "the unit vector in the direction of a" },
        ],
      },
      authoredExample: {
        prompt: "Find the direction cosines of \\(\\vec{a} = 2\\hat{i} + 3\\hat{j} - 6\\hat{k}\\).",
        steps: [
          "\\(|\\vec{a}| = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7\\).",
          "Divide each component by 7: \\(l = \\dfrac{2}{7}\\), \\(m = \\dfrac{3}{7}\\), \\(n = -\\dfrac{6}{7}\\).",
          "Check: \\(\\dfrac{4 + 9 + 36}{49} = 1\\).",
        ],
        answer: "\\(\\dfrac{2}{7}, \\dfrac{3}{7}, -\\dfrac{6}{7}\\)",
      },
      selfCheckExample: {
        prompt: "Write the scalar and vector components of the vector from \\((1, 4, 2)\\) to \\((3, 1, 2)\\).",
        steps: ["End minus start: \\((3 - 1)\\hat{i} + (1 - 4)\\hat{j} + (2 - 2)\\hat{k}\\)."],
        answer: "Scalar components \\(2, -3, 0\\); vector components \\(2\\hat{i}, -3\\hat{j}, 0\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the direction cosines of the vector from \\(A(1, 0, 2)\\) to \\(B(3, 2, 1)\\).", answer: "\\(\\dfrac{2}{3}, \\dfrac{2}{3}, -\\dfrac{1}{3}\\)" },
        { prompt: "Find the direction cosines of \\(\\hat{i} - \\hat{j} + \\hat{k}\\).", answer: "\\(\\dfrac{1}{\\sqrt{3}}, -\\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}\\)" },
      ],
      pyqExampleId: "3e328f2a-1161-417c-843c-410cd00e8c78",
      traps: [
        {
          title: "Multiplying the vector itself by the length",
          body: "A vector of length r along \\(\\vec{a}\\) is r times the **unit** vector. Multiplying \\(\\vec{a}\\) itself by r gives length \\(r|\\vec{a}|\\). Divide by \\(|\\vec{a}|\\) first.",
        },
        {
          title: "Ratios in place of cosines",
          body: "For \\(2\\hat{i} + 3\\hat{j} - 6\\hat{k}\\), the numbers 2, 3, −6 are direction ratios. The direction cosines are these divided by 7, and their squares must add up to 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmva-unitpq",
      name: "Unit vector along the line from P to Q",
      intuition:
        "First build the arrow from P to Q by subtracting the coordinates, end minus start. Then divide that arrow by its own length, so it keeps its direction but has length 1.",
      definition:
        "- For \\(P(x_1, y_1, z_1)\\) and \\(Q(x_2, y_2, z_2)\\): \\(\\overrightarrow{PQ} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}\\).\n" +
        "- The unit vector along any \\(\\vec{a}\\) is \\(\\hat{a} = \\dfrac{\\vec{a}}{|\\vec{a}|}\\).\n" +
        "- So the unit vector along PQ is \\(\\dfrac{\\overrightarrow{PQ}}{|\\overrightarrow{PQ}|}\\). Along QP every sign flips.\n" +
        "- Check: the squares of the three components of your answer add up to 1.",
      formula: {
        label: "Unit vector along PQ",
        latex: "\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}, \\quad \\overrightarrow{PQ} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}",
      },
      authoredExample: {
        prompt: "Find the unit vector in the direction of \\(\\vec{a} + \\vec{b}\\), where \\(\\vec{a} = \\hat{i} + 3\\hat{j} - \\hat{k}\\) and \\(\\vec{b} = \\hat{i} - \\hat{j} + 2\\hat{k}\\).",
        steps: [
          "Add the components: \\(\\vec{a} + \\vec{b} = 2\\hat{i} + 2\\hat{j} + \\hat{k}\\).",
          "\\(|\\vec{a} + \\vec{b}| = \\sqrt{4 + 4 + 1} = 3\\).",
          "Divide each component by 3.",
          "Check: \\(\\dfrac{4}{9} + \\dfrac{4}{9} + \\dfrac{1}{9} = 1\\).",
        ],
        answer: "\\(\\dfrac{2}{3}\\hat{i} + \\dfrac{2}{3}\\hat{j} + \\dfrac{1}{3}\\hat{k}\\)",
      },
      selfCheckExample: {
        prompt: "Find the unit vector in the direction of \\(6\\hat{i} - 2\\hat{j} + 3\\hat{k}\\).",
        steps: ["The magnitude is \\(\\sqrt{36 + 4 + 9} = 7\\)."],
        answer: "\\(\\dfrac{6}{7}\\hat{i} - \\dfrac{2}{7}\\hat{j} + \\dfrac{3}{7}\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find the unit vector in the direction opposite to \\(3\\hat{i} - 4\\hat{k}\\).", answer: "\\(-\\dfrac{3}{5}\\hat{i} + \\dfrac{4}{5}\\hat{k}\\)" },
        { prompt: "Write the unit vector in the direction of \\(-5\\hat{j}\\).", answer: "\\(-\\hat{j}\\)" },
      ],
      pyqExampleId: "0c3a4e27-b389-4e35-9b91-0d2b3fd89fcd",
      traps: [
        {
          title: "Start minus end",
          body: "\\(\\overrightarrow{PQ}\\) is Q minus P. Subtracting the other way gives \\(\\overrightarrow{QP}\\), whose unit vector points the opposite way and has every sign wrong.",
        },
        {
          title: "Dividing by the sum of the components",
          body: "For \\(2\\hat{i} + 2\\hat{j} + \\hat{k}\\) the divisor is the length \\(\\sqrt{4 + 4 + 1} = 3\\), not \\(2 + 2 + 1 = 5\\). Dividing by 5 gives a vector of length \\(\\dfrac{3}{5}\\), not a unit vector.",
        },
      ],
    },
  ],
};
