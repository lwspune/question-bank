import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_TG_DISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Distance of a Point from a Plane",
  title: "Distance of a Point from a Plane",
  oneLineDefinition:
    "The distance of a point from a plane is the plane's left side evaluated at the point, made positive and divided by the length of the normal.",
  whyItMatters:
    "6 questions: 2 each in 2023, 2024 and 2026, three MCQs and three 2-mark answers. Four ask for the distance of a point (or the origin) from a plane, the 2023 written one with the plane in vector form, giving 28/3. Two ask for the distance between parallel planes whose coefficients must first be made equal: 16/9 in 2024 and 5/√14 in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmtg-pointplane",
      name: "Distance of a point from a plane",
      intuition:
        "Put the point into the plane's equation. The number you get is zero on the plane and grows as you move away; dividing by the normal's length turns it into a true distance.",
      definition:
        "- The distance of \\((x_1, y_1, z_1)\\) from \\(ax + by + cz + d = 0\\) is \\(\\dfrac{|ax_1 + by_1 + cz_1 + d|}{\\sqrt{a^2 + b^2 + c^2}}\\).\n" +
        "- Bring every term to one side first, so the plane reads \\(\\ldots = 0\\): \\(x - 2y + 4z = 9\\) becomes \\(x - 2y + 4z - 9 = 0\\).\n" +
        "- From the origin the distance is \\(\\dfrac{|d|}{\\sqrt{a^2 + b^2 + c^2}}\\).\n" +
        "- A plane \\(\\vec{r} \\cdot (a\\hat{i} + b\\hat{j} + c\\hat{k}) = p\\) is \\(ax + by + cz = p\\) in Cartesian form.",
      formula: {
        label: "Point to plane",
        latex: "d = \\frac{|ax_1 + by_1 + cz_1 + d|}{\\sqrt{a^2 + b^2 + c^2}}",
      },
      authoredExample: {
        prompt: "Find the distance of \\((3, -2, 1)\\) from the plane \\(2x - y + 2z + 3 = 0\\).",
        steps: [
          "Substitute: \\(6 + 2 + 2 + 3 = 13\\).",
          "Length of the normal: \\(\\sqrt{4 + 1 + 4} = 3\\).",
        ],
        answer: "\\(\\dfrac{13}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the distance of the origin from \\(2x + y - 2z = 6\\).",
        steps: ["\\(\\dfrac{6}{\\sqrt{4 + 1 + 4}}\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Find the distance of \\((1, 1, 1)\\) from \\(x + y + z = 0\\).", answer: "\\(\\sqrt{3}\\)" },
        { prompt: "Find the distance of \\((0, 0, 5)\\) from the plane \\(z = 1\\).", answer: "4" },
      ],
      pyqExampleId: "982c5088-5920-4687-8afd-dad35cf1e5c2",
      traps: [
        {
          title: "Leaving the constant on the right",
          body: "For \\(x + 2y - 2z = 9\\) at \\((2, 3, -5)\\), use \\(2 + 6 + 10 - 9 = 9\\), then divide by 3. Forgetting the \\(-9\\) gives \\(\\dfrac{18}{3} = 6\\).",
        },
        {
          title: "Not rationalising to match",
          body: "\\(\\dfrac{13}{\\sqrt{21}}\\) is printed as \\(\\dfrac{13\\sqrt{21}}{21}\\). Both are right; \\(\\dfrac{13}{21}\\) is not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-parplanes",
      name: "Distance between parallel planes",
      intuition:
        "Parallel planes are the same tilt slid apart. Once they are written with the same coefficients, the gap is the difference of the constants over the normal's length.",
      definition:
        "- First make the x, y, z coefficients identical: divide \\(3x - 6y + 6z = 2\\) by 3 to get \\(x - 2y + 2z = \\dfrac{2}{3}\\).\n" +
        "- For \\(ax + by + cz + d_1 = 0\\) and \\(ax + by + cz + d_2 = 0\\): distance \\(= \\dfrac{|d_1 - d_2|}{\\sqrt{a^2 + b^2 + c^2}}\\).\n" +
        "- Or pick any point on one plane and find its distance from the other.",
      formula: {
        label: "Parallel planes",
        latex: "d = \\frac{|d_1 - d_2|}{\\sqrt{a^2 + b^2 + c^2}}",
      },
      authoredExample: {
        prompt: "Find the distance between \\(2x + 2y - z = 3\\) and \\(4x + 4y - 2z + 5 = 0\\).",
        steps: [
          "Halve the second: \\(2x + 2y - z + \\dfrac{5}{2} = 0\\). The first is \\(2x + 2y - z - 3 = 0\\).",
          "\\(|d_1 - d_2| = \\left|-3 - \\dfrac{5}{2}\\right| = \\dfrac{11}{2}\\).",
          "Divide by \\(\\sqrt{4 + 4 + 1} = 3\\).",
        ],
        answer: "\\(\\dfrac{11}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Find the distance between \\(x + y + z = 1\\) and \\(x + y + z = 4\\).",
        steps: ["\\(\\dfrac{|4 - 1|}{\\sqrt{3}}\\)."],
        answer: "\\(\\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "Find the distance between \\(3x - 4y = 1\\) and \\(3x - 4y = 11\\).", answer: "2" },
        { prompt: "Find the distance between \\(x - 2y + 2z = 1\\) and \\(-x + 2y - 2z = 5\\).", answer: "2" },
      ],
      pyqExampleId: "c1a78ffd-957a-419d-bdbe-417a81b6a6aa",
      traps: [
        {
          title: "Subtracting before matching",
          body: "\\(x - 2y + 2z = 6\\) and \\(3x - 6y + 6z = 2\\) do not give \\(\\dfrac{|6 - 2|}{3}\\). Divide the second by 3 first: \\(\\dfrac{|6 - \\frac{2}{3}|}{3} = \\dfrac{16}{9}\\).",
        },
        {
          title: "Constants on different sides",
          body: "\\(2x - y + 3z + 4 = 0\\) has \\(d_1 = 4\\); \\(2x - y + 3z - 1 = 0\\) has \\(d_2 = -1\\). The gap is \\(|4 - (-1)| = 5\\), not 3.",
        },
      ],
    },
  ],
};
