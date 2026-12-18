import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_TG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance of a Point from a Plane",
  title: "Distance of a Point from a Plane",
  oneLineDefinition:
    "The distance of (x₁, y₁, z₁) from ax + by + cz = d is |ax₁ + by₁ + cz₁ − d| / √(a² + b² + c²).",
  whyItMatters:
    "1 question, in 2023: the distance of (2, 5, −3) from a plane given in vector form, r · n = 4 with normal (6, −3, 2). Write the plane in Cartesian form first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmtg-dist",
      name: "Perpendicular distance from a plane",
      intuition:
        "Put the point into the plane's equation. The amount by which it fails to be zero, divided by the length of the normal, is how far off the plane the point sits.",
      definition:
        "- Cartesian: \\(d = \\dfrac{|ax_1 + by_1 + cz_1 - d_0|}{\\sqrt{a^2 + b^2 + c^2}}\\) for the plane \\(ax + by + cz = d_0\\).\n" +
        "- Vector: for \\(\\vec{r} \\cdot \\vec{n} = d_0\\) and the point \\(\\vec{a}\\), \\(d = \\dfrac{|\\vec{a} \\cdot \\vec{n} - d_0|}{|\\vec{n}|}\\).\n" +
        "- \\(\\vec{r} \\cdot (a\\hat{i} + b\\hat{j} + c\\hat{k}) = d_0\\) is the same plane as \\(ax + by + cz = d_0\\).\n" +
        "- Parallel planes \\(ax + by + cz = d_1\\) and \\(ax + by + cz = d_2\\) are \\(\\dfrac{|d_1 - d_2|}{\\sqrt{a^2 + b^2 + c^2}}\\) apart.",
      formula: {
        label: "Distance from a plane",
        latex: "d = \\frac{|ax_1 + by_1 + cz_1 - d_0|}{\\sqrt{a^2 + b^2 + c^2}}",
      },
      authoredExample: {
        prompt: "Find the distance of (1, 2, 3) from \\(2x - y + 2z = 3\\).",
        steps: [
          "\\(2(1) - 2 + 2(3) - 3 = 3\\).",
          "\\(\\sqrt{4 + 1 + 4} = 3\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "Find the distance of the origin from \\(3x + 4z = 10\\).",
        steps: ["\\(\\dfrac{|0 - 10|}{5}\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Distance of (2, 0, 1) from \\(\\vec{r} \\cdot (\\hat{i} + 2\\hat{j} - 2\\hat{k}) = 6\\).", answer: "2" },
        { prompt: "Distance between the planes \\(2x + y + 2z = 3\\) and \\(2x + y + 2z = 12\\).", answer: "3" },
      ],
      pyqExampleId: "0c77946e-2e3e-4c1c-9814-f50d7b295585",
      traps: [
        {
          title: "Forgetting d",
          body: "Subtract the right-hand side: the numerator is \\(ax_1 + by_1 + cz_1 - d_0\\), not \\(ax_1 + by_1 + cz_1\\).",
        },
        {
          title: "A negative distance",
          body: "Take the absolute value: a distance is never negative.",
        },
      ],
    },
  ],
};
