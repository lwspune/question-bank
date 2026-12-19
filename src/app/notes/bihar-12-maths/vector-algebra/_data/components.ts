import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_VA_COMPONENTS_NOTE: SubtopicNote = {
  subtopicName: "Components and Direction Cosines",
  title: "Components and Direction Cosines",
  oneLineDefinition:
    "The numbers in front of i, j and k are a vector's components, and each component divided by the length is a direction cosine.",
  whyItMatters:
    "3 questions, one a year from 2024 to 2026. The 2024 2-mark answer asks for the direction cosines of 3i − 4j + 12k, which are 3/13, −4/13 and 12/13. The 2025 and 2026 MCQs ask for a length from components: |i − j − 3k| = √11 and |3i + 4j + 7k| = √74.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmva-compform",
      name: "A vector in component form",
      intuition:
        "Any vector in space is so many steps along x, so many along y and so many along z. Those three numbers are the whole vector.",
      definition:
        "- The point \\(P(x, y, z)\\) has position vector \\(\\overrightarrow{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}\\).\n" +
        "- \\(x, y, z\\) are the **scalar components**; \\(x\\hat{i}, y\\hat{j}, z\\hat{k}\\) are the **vector components**.\n" +
        "- Two vectors are equal exactly when their components match one by one.\n" +
        "- The length comes from the components: \\(|\\overrightarrow{OP}| = \\sqrt{x^2 + y^2 + z^2}\\), the distance of P from the origin.",
      formula: {
        label: "Position vector of P(x, y, z)",
        latex: "\\overrightarrow{OP} = x\\hat{i} + y\\hat{j} + z\\hat{k}, \\quad |\\overrightarrow{OP}| = \\sqrt{x^2 + y^2 + z^2}",
      },
      authoredExample: {
        prompt: "Write the position vector of \\(P(-2, 1, 5)\\) and find the distance of P from the origin.",
        steps: [
          "\\(\\overrightarrow{OP} = -2\\hat{i} + \\hat{j} + 5\\hat{k}\\).",
          "\\(|\\overrightarrow{OP}| = \\sqrt{4 + 1 + 25} = \\sqrt{30}\\).",
        ],
        answer: "\\(-2\\hat{i} + \\hat{j} + 5\\hat{k}\\), distance \\(\\sqrt{30}\\)",
      },
      selfCheckExample: {
        prompt: "Write the scalar components of \\(5\\hat{i} - 7\\hat{k}\\).",
        steps: ["The missing j part is 0."],
        answer: "\\(5, 0, -7\\)",
      },
      practiceSet: [
        { prompt: "Find the distance of \\((1, -2, 2)\\) from the origin.", answer: "3" },
        { prompt: "Find \\(a\\) and \\(b\\) if \\(2\\hat{i} + a\\hat{j} + 3\\hat{k} = b\\hat{i} - 4\\hat{j} + 3\\hat{k}\\).", answer: "\\(a = -4\\), \\(b = 2\\)" },
      ],
      pyqExampleId: "f474be71-d92d-4dfc-8f65-f14d8dbcfd7c",
      traps: [
        {
          title: "A square is never negative",
          body: "In \\(|\\hat{i} - \\hat{j} - 3\\hat{k}|\\) the squares are \\(1, 1, 9\\), all added, giving \\(\\sqrt{11}\\). Letting the minus signs subtract, \\(9 - 1 - 1 = 7\\), gives \\(\\sqrt{7}\\), one of the wrong options.",
        },
        {
          title: "The root left off",
          body: "\\(|\\hat{i} - \\hat{j} - 3\\hat{k}|^2 = 11\\), so 11 itself is a printed wrong option for the length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-dircos",
      name: "Direction cosines and direction ratios",
      intuition:
        "The unit vector along a direction has three components. Those three numbers are the cosines of the angles the direction makes with the x, y and z axes.",
      definition:
        "- For \\(\\vec{r} = a\\hat{i} + b\\hat{j} + c\\hat{k}\\) with \\(|\\vec{r}| = r\\), the **direction cosines** are \\(l = \\dfrac{a}{r}\\), \\(m = \\dfrac{b}{r}\\), \\(n = \\dfrac{c}{r}\\).\n" +
        "- \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\), where \\(\\alpha, \\beta, \\gamma\\) are the angles with the axes.\n" +
        "- \\(l^2 + m^2 + n^2 = 1\\), a check on your answer.\n" +
        "- \\(a, b, c\\) themselves (or any multiple of them) are **direction ratios**.",
      formula: {
        label: "Direction cosines",
        latex: "l = \\frac{a}{r},\\; m = \\frac{b}{r},\\; n = \\frac{c}{r}, \\quad l^2 + m^2 + n^2 = 1",
      },
      authoredExample: {
        prompt: "Find the direction cosines of \\(2\\hat{i} - 6\\hat{j} + 3\\hat{k}\\).",
        steps: [
          "\\(r = \\sqrt{4 + 36 + 9} = 7\\).",
          "Divide each component by 7.",
          "Check: \\(\\dfrac{4 + 36 + 9}{49} = 1\\).",
        ],
        answer: "\\(\\dfrac{2}{7}, -\\dfrac{6}{7}, \\dfrac{3}{7}\\)",
      },
      selfCheckExample: {
        prompt: "Find the direction cosines of \\(\\hat{i} + \\hat{j} + \\hat{k}\\).",
        steps: ["The length is \\(\\sqrt{3}\\)."],
        answer: "\\(\\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}, \\dfrac{1}{\\sqrt{3}}\\)",
      },
      practiceSet: [
        { prompt: "Find the direction cosines of \\(\\hat{j}\\).", answer: "\\(0, 1, 0\\)" },
        { prompt: "A line makes angles \\(90^\\circ\\), \\(60^\\circ\\), \\(30^\\circ\\) with the axes. Find its direction cosines.", answer: "\\(0, \\dfrac{1}{2}, \\dfrac{\\sqrt{3}}{2}\\)" },
      ],
      pyqExampleId: "51367e39-9cf2-4553-be6b-c91da9ef4a91",
      traps: [
        {
          title: "Giving the ratios as the cosines",
          body: "\\(3, -4, 12\\) are direction ratios. The cosines are these divided by 13, and their squares must add to 1.",
        },
        {
          title: "Dropping the minus sign",
          body: "A negative component gives a negative direction cosine: \\(-\\dfrac{4}{13}\\), not \\(\\dfrac{4}{13}\\). The angle with that axis is obtuse.",
        },
      ],
    },
  ],
};
