import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_VA_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula",
  title: "Section Formula",
  oneLineDefinition:
    "The point dividing AB internally in the ratio m : n has position vector (mb + na)/(m + n).",
  whyItMatters:
    "3 questions: 2 in 2023 and 1 in 2024. Dividing the join of (2, −5, 1) and (1, 4, −6) in the ratio 2 : 3 internally (2023), and finding a triangle's vertices from the mid-points (1, 5, −1), (0, 4, −2), (2, 3, 4) of its sides, asked in both 2023 and 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmva-section",
      name: "Dividing a line segment",
      intuition:
        "The dividing point is a weighted average of the two ends. The weight on each end is the part of the ratio next to the other end, so the point sits closer to the heavier end.",
      definition:
        "- **Internal**, ratio m : n: \\(\\vec{r} = \\dfrac{m\\vec{b} + n\\vec{a}}{m + n}\\).\n" +
        "- **External**, ratio m : n: \\(\\vec{r} = \\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\).\n" +
        "- **Mid-point:** \\(\\vec{r} = \\dfrac{\\vec{a} + \\vec{b}}{2}\\).\n" +
        "- In coordinates, apply the same formula to x, y and z separately.",
      formula: {
        label: "Internal division",
        latex: "\\vec{r} = \\frac{m\\vec{b} + n\\vec{a}}{m + n}",
      },
      authoredExample: {
        prompt: "Find the point dividing the join of P(1, −2, 4) and Q(7, 4, −2) internally in the ratio 1 : 2.",
        steps: [
          "\\(m = 1\\) goes with Q and \\(n = 2\\) with P: \\(\\dfrac{1\\cdot Q + 2\\cdot P}{3}\\).",
          "\\(\\left(\\dfrac{7 + 2}{3}, \\dfrac{4 - 4}{3}, \\dfrac{-2 + 8}{3}\\right)\\).",
        ],
        answer: "(3, 0, 2)",
      },
      selfCheckExample: {
        prompt: "Find the mid-point of (2, 4, −6) and (6, 0, 2).",
        steps: ["Average each coordinate."],
        answer: "(4, 2, −2)",
      },
      practiceSet: [
        { prompt: "Find the point dividing the join of (2, 1, 3) and (5, 7, 0) internally in the ratio 2 : 1.", answer: "(4, 5, 1)" },
        { prompt: "Find the point dividing the join of A(1, 1, 1) and B(3, 3, 3) externally in the ratio 2 : 1.", answer: "(5, 5, 5)" },
      ],
      pyqExampleId: "fd6b247e-04f0-4ac4-a9ba-87f9f68cf667",
      traps: [
        {
          title: "Weights on the wrong ends",
          body: "In m : n from A to B, m multiplies \\(\\vec{b}\\) and n multiplies \\(\\vec{a}\\).",
        },
        {
          title: "External division sign",
          body: "Externally the formula has minus signs above and below: \\(\\dfrac{m\\vec{b} - n\\vec{a}}{m - n}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-midpoints",
      name: "Vertices from the mid-points",
      intuition:
        "Each mid-point is half the sum of two vertices. Adding all three mid-points counts every vertex twice, so the sum of the vertices equals the sum of the mid-points.",
      definition:
        "- Let D, E, F be the mid-points of BC, CA, AB. Then \\(B + C = 2D\\), \\(C + A = 2E\\), \\(A + B = 2F\\).\n" +
        "- Adding: \\(A + B + C = D + E + F\\).\n" +
        "- So \\(A = E + F - D\\), \\(B = F + D - E\\), \\(C = D + E - F\\).\n" +
        "- Check one answer: the mid-point of B and C must come out as D.",
      formula: {
        label: "A vertex from the mid-points",
        latex: "A = E + F - D",
      },
      authoredExample: {
        prompt: "The mid-points of BC, CA, AB are D(2, 1, 0), E(1, 3, 2), F(3, 1, 4). Find A, B, C.",
        steps: [
          "\\(A = E + F - D = (2, 3, 6)\\).",
          "\\(B = F + D - E = (4, -1, 2)\\), \\(C = D + E - F = (0, 3, -2)\\).",
          "Check: the mid-point of B and C is (2, 1, 0) = D.",
        ],
        answer: "A(2, 3, 6), B(4, −1, 2), C(0, 3, −2)",
      },
      selfCheckExample: {
        prompt: "The triangle formed by the mid-points has the same centroid as the original. Find it for D(2, 1, 0), E(1, 3, 2), F(3, 1, 4).",
        steps: ["\\(\\dfrac{D + E + F}{3}\\)."],
        answer: "(2, 5/3, 2)",
      },
      practiceSet: [
        { prompt: "Mid-points of BC, CA, AB are (1, 0, 0), (0, 1, 0), (0, 0, 1). Find A.", answer: "(−1, 1, 1)" },
        { prompt: "If A + B + C = (6, 3, 9), find the centroid.", answer: "(2, 1, 3)" },
      ],
      pyqExampleId: "59db5db6-9c39-44f2-8fd0-390680ef4f56",
      traps: [
        {
          title: "Pairing the wrong mid-point",
          body: "The vertex A is opposite side BC, whose mid-point is D. A uses the other two: \\(A = E + F - D\\).",
        },
        {
          title: "Not checking",
          body: "One mid-point check catches a sign slip in seconds.",
        },
      ],
    },
  ],
};
