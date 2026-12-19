import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_TG_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Plane",
  title: "Plane",
  oneLineDefinition:
    "A plane ax + by + cz + d = 0 has normal direction ratios a, b, c, and every plane parallel to it keeps the same a, b, c with a different constant.",
  whyItMatters:
    "9 questions: 3 in 2023, 3 in 2024, 2 in 2025 and 1 in 2026, seven MCQs and two 2-mark answers. Picking the plane parallel to a given one was set as an MCQ in 2023, 2024 and 2025, and as a written answer in 2025 (through (1, 2, 3), parallel to 3x + 4y − 5z = 0). Three ask about intercepts, two of them building the plane from intercepts such as −2, 3 and 4.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmtg-normal",
      name: "The normal and parallel planes",
      intuition:
        "The coefficients of x, y and z point straight out of the plane: they are the normal. Parallel planes share that normal and differ only in the constant, which slides the plane along.",
      definition:
        "- The plane \\(ax + by + cz + d = 0\\) has normal direction ratios \\(a, b, c\\); the constant d is not part of the normal.\n" +
        "- The plane through \\((x_1, y_1, z_1)\\) with normal \\(a, b, c\\) is \\(a(x - x_1) + b(y - y_1) + c(z - z_1) = 0\\).\n" +
        "- A plane parallel to \\(ax + by + cz + d = 0\\) is \\(ax + by + cz = k\\); find k by putting in a point the plane passes through.\n" +
        "- The coordinate planes: the xy-plane is \\(z = 0\\), the yz-plane \\(x = 0\\), the zx-plane \\(y = 0\\).\n" +
        "- In vector form, \\(\\vec{r} \\cdot \\vec{n} = d\\) is the plane with normal \\(\\vec{n}\\).",
      formula: {
        label: "Plane through a point with a given normal",
        latex: "a(x - x_1) + b(y - y_1) + c(z - z_1) = 0",
      },
      authoredExample: {
        prompt: "Find the plane through \\((1, 0, -2)\\) with normal \\(3\\hat{i} - \\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(3(x - 1) - 1(y - 0) + 2(z + 2) = 0\\).",
          "Expand: \\(3x - 3 - y + 2z + 4 = 0\\).",
        ],
        answer: "\\(3x - y + 2z + 1 = 0\\)",
      },
      selfCheckExample: {
        prompt: "Write the direction ratios of the normal to \\(2x - y + 4 = 0\\).",
        steps: ["There is no z term, so its coefficient is 0."],
        answer: "\\(2, -1, 0\\)",
      },
      practiceSet: [
        { prompt: "Write the equation of the yz-plane.", answer: "\\(x = 0\\)" },
        { prompt: "Find the plane through the origin parallel to \\(x + y + z = 1\\).", answer: "\\(x + y + z = 0\\)" },
        { prompt: "Find the plane through \\((2, 1, -1)\\) parallel to \\(x - 2y + 3z = 7\\).", answer: "\\(x - 2y + 3z + 3 = 0\\)" },
      ],
      pyqExampleId: "638fca38-44ef-4061-873c-7d8d4ad8c549",
      traps: [
        {
          title: "Changing a coefficient",
          body: "A plane parallel to \\(9x - 8y + 7z = 10\\) keeps \\(9, -8, 7\\) exactly; only the constant changes. An option with \\(-7z\\) or \\(+8y\\) is a different plane.",
        },
        {
          title: "Counting the constant in the normal",
          body: "The normal to \\(x + 2y - 3z + 15 = 0\\) is \\(1, 2, -3\\). The 15 says where the plane sits, not which way it faces.",
        },
        {
          title: "Naming the plane by the missing letter",
          body: "The xy-plane is where z is zero, so its equation is \\(z = 0\\), not \\(x = 0\\) or \\(y = 0\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-intercept",
      name: "Intercept form",
      intuition:
        "Where the plane crosses the x-axis, y and z are both 0. Divide the equation through so the right side is 1, and the denominators are the three crossing points.",
      definition:
        "- A plane cutting the axes at \\(a, b, c\\) is \\(\\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1\\).\n" +
        "- To read the intercepts of \\(px + qy + rz = s\\), put two variables 0: the x-intercept is \\(\\dfrac{s}{p}\\).\n" +
        "- To build the plane from intercepts, write the intercept form and clear fractions with the LCM.\n" +
        "- A negative intercept gives a minus sign in front of that term.",
      formula: {
        label: "Intercept form",
        latex: "\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1",
      },
      authoredExample: {
        prompt: "Find the intercepts made by \\(2x - 3y + 4z = 12\\) on the axes.",
        steps: [
          "Divide by 12: \\(\\dfrac{x}{6} + \\dfrac{y}{-4} + \\dfrac{z}{3} = 1\\).",
          "Read the denominators.",
        ],
        answer: "\\(6, -4, 3\\)",
      },
      selfCheckExample: {
        prompt: "Write the plane with intercepts 1, 1, 1.",
        steps: ["Each denominator is 1."],
        answer: "\\(x + y + z = 1\\)",
      },
      practiceSet: [
        { prompt: "Find the x-intercept of \\(4x + 2y - z = 8\\).", answer: "2" },
        { prompt: "Find the plane with intercepts \\(3, -2, 6\\).", answer: "\\(2x - 3y + z = 6\\)" },
      ],
      pyqExampleId: "62acd580-d538-46e7-9f42-82cb05098f19",
      traps: [
        {
          title: "Inverting the intercept",
          body: "The x-intercept of \\(3x + 4y + 5z = 13\\) is \\(\\dfrac{13}{3}\\), the constant over the coefficient. \\(\\dfrac{3}{13}\\) is a printed wrong option.",
        },
        {
          title: "Losing the right side",
          body: "The intercept form equals 1. Clearing fractions in \\(\\dfrac{x}{-2} + \\dfrac{y}{3} + \\dfrac{z}{4} = 1\\) gives \\(-6x + 4y + 3z = 12\\), that is \\(6x - 4y - 3z + 12 = 0\\). Writing \\(= 0\\) gives a plane through the origin.",
        },
      ],
    },
  ],
};
