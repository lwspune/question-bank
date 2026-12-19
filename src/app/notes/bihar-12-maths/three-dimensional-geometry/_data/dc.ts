import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_TG_DC_NOTE: SubtopicNote = {
  subtopicName: "Direction Cosines and Direction Ratios",
  title: "Direction Cosines and Direction Ratios",
  oneLineDefinition:
    "Direction cosines are the cosines of the angles a line makes with the axes; direction ratios are any three numbers in the same proportion.",
  whyItMatters:
    "10 MCQs: 3 in 2023, 3 in 2024, 2 in 2025 and 2 in 2026. Five ask for direction cosines (from ratios such as 2, 6, −3, or the rule l² + m² + n² = 1), four use the fact that parallel lines have proportional ratios (2, 7, 9 and 6, 21, x gives x = 27), and one asks for the distance between two points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmtg-dircos",
      name: "Direction cosines from direction ratios",
      intuition:
        "Direction ratios only say which way a line points, in any scale. Divide them by the length of the ratio vector and you get the one set, the direction cosines, whose squares add to exactly 1.",
      definition:
        "- If the line makes angles \\(\\alpha, \\beta, \\gamma\\) with the x, y and z axes, its direction cosines are \\(l = \\cos\\alpha\\), \\(m = \\cos\\beta\\), \\(n = \\cos\\gamma\\).\n" +
        "- Always \\(l^2 + m^2 + n^2 = 1\\), that is \\(\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1\\).\n" +
        "- From direction ratios \\(a, b, c\\): \\(l = \\dfrac{a}{\\sqrt{a^2 + b^2 + c^2}}\\), and the same for m and n. Signs are kept.\n" +
        "- The line through \\((x_1, y_1, z_1)\\) and \\((x_2, y_2, z_2)\\) has direction ratios \\(x_2 - x_1, y_2 - y_1, z_2 - z_1\\).\n" +
        "- The axes: x-axis \\(1, 0, 0\\); y-axis \\(0, 1, 0\\); z-axis \\(0, 0, 1\\).",
      formula: {
        label: "Direction cosines",
        latex: "l = \\frac{a}{\\sqrt{a^2 + b^2 + c^2}},\\; m = \\frac{b}{\\sqrt{a^2 + b^2 + c^2}},\\; n = \\frac{c}{\\sqrt{a^2 + b^2 + c^2}}",
      },
      authoredExample: {
        prompt: "Find the direction cosines of the line through \\((1, 2, 3)\\) and \\((3, 0, 4)\\).",
        steps: [
          "Direction ratios: \\(3 - 1, 0 - 2, 4 - 3\\), that is \\(2, -2, 1\\).",
          "Their length: \\(\\sqrt{4 + 4 + 1} = 3\\).",
          "Divide each by 3.",
        ],
        answer: "\\(\\dfrac{2}{3}, -\\dfrac{2}{3}, \\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Write the direction cosines of the x-axis.",
        steps: ["The x-axis makes angles \\(0^\\circ, 90^\\circ, 90^\\circ\\) with the axes."],
        answer: "\\(1, 0, 0\\)",
      },
      practiceSet: [
        { prompt: "Can \\(\\dfrac{1}{2}, \\dfrac{1}{2}, \\dfrac{1}{2}\\) be the direction cosines of a line?", answer: "No, their squares add to \\(\\dfrac{3}{4}\\), not 1" },
        { prompt: "If \\(l = \\dfrac{1}{\\sqrt{2}}\\) and \\(m = \\dfrac{1}{2}\\), find \\(n\\).", answer: "\\(n = \\pm\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "c778e8f0-03a3-484d-a05b-10218830f074",
      traps: [
        {
          title: "Dividing by the ratio itself",
          body: "For ratios 1, 3, 5 the divisor is \\(\\sqrt{1 + 9 + 25} = \\sqrt{35}\\) for every term. The option \\(\\dfrac{1}{9}, \\dfrac{1}{3}, \\dfrac{1}{5}\\) flips the numbers instead.",
        },
        {
          title: "Moving a minus sign",
          body: "Ratios 2, 6, −3 give \\(\\dfrac{2}{7}, \\dfrac{6}{7}, -\\dfrac{3}{7}\\). The minus stays with the third term; the option with \\(-\\dfrac{6}{7}\\) has moved it.",
        },
        {
          title: "Sines instead of cosines",
          body: "\\(\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1\\). The sines add to 2, not 1, so an option with sines equal to 1 is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-parallel",
      name: "Parallel lines: proportional direction ratios",
      intuition:
        "Parallel lines point the same way, so their direction ratios are the same numbers up to a scale. Each ratio of one line is the same multiple of the matching ratio of the other.",
      definition:
        "- Lines with direction ratios \\(a_1, b_1, c_1\\) and \\(a_2, b_2, c_2\\) are parallel exactly when \\(\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}\\).\n" +
        "- To find a missing ratio, get the scale from a complete pair and use it on the missing one.\n" +
        "- Cross multiplying any two of the fractions gives a relation such as \\(a_1c_2 = a_2c_1\\).",
      formula: {
        label: "Parallel lines",
        latex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}",
      },
      authoredExample: {
        prompt: "Show that the line through \\((1, -1, 2)\\) and \\((3, 4, -2)\\) is parallel to the line through \\((0, 3, 2)\\) and \\((2, 8, -2)\\).",
        steps: [
          "First line: \\(3 - 1, 4 + 1, -2 - 2\\), that is \\(2, 5, -4\\).",
          "Second line: \\(2 - 0, 8 - 3, -2 - 2\\), that is \\(2, 5, -4\\).",
          "The ratios are equal (scale 1), so the lines are parallel.",
        ],
        answer: "Parallel, both have direction ratios \\(2, 5, -4\\)",
      },
      selfCheckExample: {
        prompt: "Are lines with direction ratios \\(1, 2, 3\\) and \\(-2, -4, -6\\) parallel?",
        steps: ["Each ratio of the second is \\(-2\\) times the first."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Lines with direction ratios \\(2, k, 4\\) and \\(1, 3, 2\\) are parallel. Find \\(k\\).", answer: "6" },
        { prompt: "Lines with direction ratios \\(p, q, r\\) and \\(u, v, w\\) are parallel. Write \\(pv\\) in terms of the others.", answer: "\\(pv = qu\\)" },
      ],
      pyqExampleId: "d0d7795c-8403-451f-bf78-2502d775f80d",
      traps: [
        {
          title: "Using the perpendicular condition",
          body: "Parallel means proportional. The sum \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\) is the test for perpendicular lines.",
        },
        {
          title: "Getting the scale upside down",
          body: "For \\(x, 5, 3\\) and \\(20, 10, 6\\) the first line is half the second, so \\(x = 10\\), not 40.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmtg-distance",
      name: "Distance between two points",
      intuition:
        "The gap between two points is the length of the vector joining them: take the three differences, square, add and take the root.",
      definition:
        "- The distance between \\((x_1, y_1, z_1)\\) and \\((x_2, y_2, z_2)\\) is \\(\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}\\).\n" +
        "- Subtracting a negative coordinate adds: \\(7 - (-5) = 12\\).\n" +
        "- The order of the points does not matter, since every difference is squared.",
      formula: {
        label: "Distance formula",
        latex: "d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}",
      },
      authoredExample: {
        prompt: "Find the distance between \\((2, -1, 3)\\) and \\((-1, 3, 3)\\).",
        steps: [
          "Differences: \\(-3, 4, 0\\).",
          "\\(9 + 16 + 0 = 25\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "Find the distance of \\((2, 3, 6)\\) from the origin.",
        steps: ["\\(4 + 9 + 36 = 49\\)."],
        answer: "7",
      },
      practiceSet: [
        { prompt: "Find the distance between \\((1, 2, 3)\\) and \\((3, 4, 4)\\).", answer: "3" },
        { prompt: "Find the distance between \\((-1, 0, 2)\\) and \\((1, 0, 2)\\).", answer: "2" },
      ],
      pyqExampleId: "293094ac-4ada-44cc-851f-8012cfdd8d87",
      traps: [
        {
          title: "Subtracting a negative",
          body: "From \\((4, 3, 7)\\) to \\((1, -1, -5)\\) the differences are 3, 4 and 12, giving 13. Writing \\(3 - 1 = 2\\) or \\(7 - 5 = 2\\) gives a wrong root.",
        },
        {
          title: "Adding the differences",
          body: "\\(3 + 4 + 12 = 19\\) is not a distance. Square each difference first.",
        },
      ],
    },
  ],
};
