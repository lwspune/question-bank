import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_TG_SHORTEST_NOTE: SubtopicNote = {
  subtopicName: "Shortest Distance Between Two Lines",
  title: "Shortest Distance Between Two Lines",
  oneLineDefinition:
    "Skew lines are neither parallel nor intersecting; the shortest distance between them is measured along the common perpendicular, found with a cross product and a dot product.",
  whyItMatters:
    "6 questions, all 4-mark answers: 2 in 2023, 1 in 2024, 2 in 2025 and 1 in 2026. Question 23 (question 22 in 2026) asked for a shortest distance every year, and in 2023 and 2025 both the question and its OR did. Five of the pairs are skew lines and one, the 2023 OR, is a pair of parallel lines. One skew pair was given in Cartesian form (2025) and one with the parameter inside each component (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmtg-skew",
      name: "Skew lines: the cross product formula",
      intuition:
        "The shortest segment joining two skew lines is perpendicular to both of them, so it runs along \\(\\vec{b_1} \\times \\vec{b_2}\\). Take any point on each line, join them, and project that joining vector onto the direction of \\(\\vec{b_1} \\times \\vec{b_2}\\). The length of that projection is the shortest distance.",
      definition:
        "The steps a full 4-mark answer shows, one a line:\n" +
        "- Write each line as \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\), and name \\(\\vec{a_1}, \\vec{b_1}, \\vec{a_2}, \\vec{b_2}\\).\n" +
        "- Find \\(\\vec{a_2} - \\vec{a_1}\\).\n" +
        "- Find \\(\\vec{b_1} \\times \\vec{b_2}\\) by the determinant, then \\(|\\vec{b_1} \\times \\vec{b_2}|\\).\n" +
        "- Find \\((\\vec{a_2} - \\vec{a_1}) \\cdot (\\vec{b_1} \\times \\vec{b_2})\\).\n" +
        "- Divide, take the modulus, and end with \"units\".\n" +
        "- Lines that intersect have shortest distance 0, so for two lines that are not parallel a zero answer means they meet.",
      formula: {
        label: "Shortest distance between skew lines",
        latex: "d = \\left|\\frac{(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1})}{|\\vec{b_1} \\times \\vec{b_2}|}\\right|",
        symbols: [
          { symbol: "\\(\\vec{a_1}, \\vec{a_2}\\)", meaning: "position vectors of a point on each line" },
          { symbol: "\\(\\vec{b_1}, \\vec{b_2}\\)", meaning: "vectors along the two lines" },
        ],
      },
      authoredExample: {
        prompt: "Show that the lines \\(\\vec{r} = (\\hat{i} - \\hat{j} + 2\\hat{k}) + \\lambda(\\hat{i} + \\hat{j})\\) and \\(\\vec{r} = (3\\hat{i} + 3\\hat{j}) + \\mu(\\hat{j} - \\hat{k})\\) intersect.",
        steps: [
          "\\(\\vec{a_1} = \\hat{i} - \\hat{j} + 2\\hat{k}\\), \\(\\vec{b_1} = \\hat{i} + \\hat{j}\\); \\(\\vec{a_2} = 3\\hat{i} + 3\\hat{j}\\), \\(\\vec{b_2} = \\hat{j} - \\hat{k}\\).",
          "\\(\\vec{b_1}\\) is not a multiple of \\(\\vec{b_2}\\), so the lines are not parallel.",
          "\\(\\vec{a_2} - \\vec{a_1} = 2\\hat{i} + 4\\hat{j} - 2\\hat{k}\\).",
          "\\(\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 1 & 0 \\\\ 0 & 1 & -1 \\end{vmatrix} = \\hat{i}(-1 - 0) - \\hat{j}(-1 - 0) + \\hat{k}(1 - 0) = -\\hat{i} + \\hat{j} + \\hat{k}\\).",
          "\\((\\vec{a_2} - \\vec{a_1}) \\cdot (\\vec{b_1} \\times \\vec{b_2}) = -2 + 4 - 2 = 0\\), so \\(d = 0\\).",
        ],
        answer: "The shortest distance is 0 and the lines are not parallel, so they intersect (at \\((3, 1, 2)\\))",
      },
      selfCheckExample: {
        prompt: "Find \\(\\vec{b_1} \\times \\vec{b_2}\\) for \\(\\vec{b_1} = \\hat{i} + 2\\hat{j}\\) and \\(\\vec{b_2} = \\hat{j} - \\hat{k}\\).",
        steps: ["\\(\\hat{i}(2 \\cdot (-1) - 0 \\cdot 1) - \\hat{j}(1 \\cdot (-1) - 0 \\cdot 0) + \\hat{k}(1 \\cdot 1 - 2 \\cdot 0)\\)."],
        answer: "\\(-2\\hat{i} + \\hat{j} + \\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "For two lines, \\(\\vec{a_2} - \\vec{a_1} = 2\\hat{i} - \\hat{j} + 3\\hat{k}\\) and \\(\\vec{b_1} \\times \\vec{b_2} = \\hat{i} + 4\\hat{j} - 2\\hat{k}\\). Find the shortest distance.", answer: "\\(\\dfrac{|2 - 4 - 6|}{\\sqrt{21}} = \\dfrac{8}{\\sqrt{21}}\\) units" },
        { prompt: "What is the shortest distance between two lines that intersect?", answer: "0" },
      ],
      pyqExampleId: "02b4ed1e-634d-4449-ba45-01c3062b66c7",
      traps: [
        {
          title: "The middle term of the determinant",
          body: "The \\(\\hat{j}\\) term of \\(\\vec{b_1} \\times \\vec{b_2}\\) carries a minus sign in front of its bracket. Most wrong distances come from dropping it.",
        },
        {
          title: "A negative distance",
          body: "The dot product can come out negative. The distance is its modulus divided by \\(|\\vec{b_1} \\times \\vec{b_2}|\\), so it is never negative.",
        },
        {
          title: "Dividing by the wrong length",
          body: "Divide by \\(|\\vec{b_1} \\times \\vec{b_2}|\\), not by \\(|\\vec{a_2} - \\vec{a_1}|\\) or by \\(|\\vec{b_1}|\\,|\\vec{b_2}|\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmtg-rewrite",
      name: "Reading a point and a direction from other forms",
      intuition:
        "The distance formula needs each line as a point plus a multiple of a direction. Papers also print a line in Cartesian form, or with the parameter inside every component. Spend the first line of the answer turning each into \\(\\vec{a} + \\lambda\\vec{b}\\).",
      definition:
        "- **Cartesian form** \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\): the point is \\(\\vec{a} = x_1\\hat{i} + y_1\\hat{j} + z_1\\hat{k}\\) and the direction is \\(\\vec{b} = a\\hat{i} + b\\hat{j} + c\\hat{k}\\).\n" +
        "- **Parameter in each component**, such as \\((p + qt)\\hat{i} + \\dots\\): the terms without \\(t\\) make the point, and the coefficients of \\(t\\) make the direction.\n" +
        "- Check the rewrite by putting \\(t = 0\\): you should get the point.\n" +
        "- Then use the skew-lines steps as usual.",
      formula: {
        label: "Splitting a parameter form",
        latex: "(p_1 + q_1t)\\hat{i} + (p_2 + q_2t)\\hat{j} + (p_3 + q_3t)\\hat{k} = (p_1\\hat{i} + p_2\\hat{j} + p_3\\hat{k}) + t(q_1\\hat{i} + q_2\\hat{j} + q_3\\hat{k})",
      },
      authoredExample: {
        prompt: "Write \\(\\vec{r} = (2 + 3t)\\hat{i} + (1 - t)\\hat{j} + (4t - 3)\\hat{k}\\) in the form \\(\\vec{a} + t\\vec{b}\\).",
        steps: [
          "Terms without \\(t\\): \\(2\\hat{i} + \\hat{j} - 3\\hat{k}\\).",
          "Coefficients of \\(t\\): \\(3\\hat{i} - \\hat{j} + 4\\hat{k}\\).",
          "Check: \\(t = 0\\) gives \\((2, 1, -3)\\).",
        ],
        answer: "\\(\\vec{r} = (2\\hat{i} + \\hat{j} - 3\\hat{k}) + t(3\\hat{i} - \\hat{j} + 4\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\dfrac{x + 3}{1} = \\dfrac{y - 2}{4} = \\dfrac{z + 5}{-2}\\) in the form \\(\\vec{a} + \\lambda\\vec{b}\\).",
        steps: ["The point is \\((-3, 2, -5)\\) and the denominators give the direction."],
        answer: "\\(\\vec{r} = (-3\\hat{i} + 2\\hat{j} - 5\\hat{k}) + \\lambda(\\hat{i} + 4\\hat{j} - 2\\hat{k})\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\vec{r} = -s\\hat{i} + (2s + 3)\\hat{j} + (1 - s)\\hat{k}\\) in the form \\(\\vec{a} + s\\vec{b}\\).", answer: "\\(\\vec{r} = (3\\hat{j} + \\hat{k}) + s(-\\hat{i} + 2\\hat{j} - \\hat{k})\\)" },
        { prompt: "Read a point and the direction ratios of \\(\\dfrac{2x - 4}{6} = \\dfrac{y}{1} = \\dfrac{z + 1}{2}\\).", answer: "The point \\((2, 0, -1)\\); direction ratios \\(3, 1, 2\\)" },
      ],
      pyqExampleId: "d98c2f7f-e630-4a0f-968f-1ef24470f00c",
      traps: [
        {
          title: "Taking the signed number as the coordinate",
          body: "\\(\\dfrac{x + 6}{2}\\) means \\(x_1 = -6\\). Using \\(+6\\) makes \\(\\vec{a_2} - \\vec{a_1}\\) wrong and every later line with it.",
        },
        {
          title: "Splitting a component like (4 − 2t)",
          body: "\\((4 - 2t)\\hat{i}\\) gives 4 to the point and \\(-2\\) to the direction. The minus sign belongs to the coefficient of \\(t\\).",
        },
        {
          title: "A component with no constant",
          body: "In \\(-s\\hat{i}\\) the point part is 0. Write it as \\(0 + (-1)s\\) so the zero is not lost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmtg-parallelgap",
      name: "Distance between parallel lines",
      intuition:
        "Parallel lines share one direction, so \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\) and the skew formula would divide by zero. The joining vector and \\(\\vec{b}\\) make a parallelogram whose height is the gap, and that height is the area \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|\\) divided by the base \\(|\\vec{b}|\\).",
      definition:
        "- Parallel lines lie in one plane (they are coplanar).\n" +
        "- For \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b}\\): \\(d = \\dfrac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}\\).\n" +
        "- If the two directions are multiples of each other (\\(2\\hat{i} - \\hat{j}\\) and \\(4\\hat{i} - 2\\hat{j}\\)), the lines are parallel: use one of them as \\(\\vec{b}\\).\n" +
        "- Check for parallel directions first, before choosing the formula.",
      formula: {
        label: "Distance between parallel lines",
        latex: "d = \\frac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the distance between the lines \\(\\dfrac{x - 1}{2} = \\dfrac{y + 1}{-1} = \\dfrac{z}{2}\\) and \\(\\dfrac{x}{4} = \\dfrac{y - 3}{-2} = \\dfrac{z + 2}{4}\\).",
        steps: [
          "Directions \\(2, -1, 2\\) and \\(4, -2, 4\\): the second is twice the first, so the lines are parallel. Take \\(\\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\), \\(|\\vec{b}| = 3\\).",
          "\\(\\vec{a_1} = \\hat{i} - \\hat{j}\\), \\(\\vec{a_2} = 3\\hat{j} - 2\\hat{k}\\), so \\(\\vec{a_2} - \\vec{a_1} = -\\hat{i} + 4\\hat{j} - 2\\hat{k}\\).",
          "\\(\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & -1 & 2 \\\\ -1 & 4 & -2 \\end{vmatrix} = \\hat{i}(2 - 8) - \\hat{j}(-4 + 2) + \\hat{k}(8 - 1) = -6\\hat{i} + 2\\hat{j} + 7\\hat{k}\\).",
          "Its length is \\(\\sqrt{36 + 4 + 49} = \\sqrt{89}\\).",
        ],
        answer: "\\(d = \\dfrac{\\sqrt{89}}{3}\\) units",
      },
      selfCheckExample: {
        prompt: "Are lines along \\(3\\hat{i} - 6\\hat{j} + 3\\hat{k}\\) and \\(-\\hat{i} + 2\\hat{j} - \\hat{k}\\) parallel?",
        steps: ["\\(3\\hat{i} - 6\\hat{j} + 3\\hat{k} = -3(-\\hat{i} + 2\\hat{j} - \\hat{k})\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Why can the skew-lines formula not be used for two parallel lines?", answer: "For parallel lines \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\), so its denominator is 0" },
        { prompt: "For two parallel lines, \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})| = 14\\) and \\(\\vec{b} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}\\). Find the distance between them.", answer: "\\(|\\vec{b}| = 7\\), so \\(d = 2\\) units" },
      ],
      pyqExampleId: "270c9d89-5768-4aff-b7e8-6c84f7f2de35",
      traps: [
        {
          title: "Using the skew formula",
          body: "With one direction for both lines, \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\). Spot the equal (or proportional) directions first and switch to the parallel formula.",
        },
        {
          title: "Dividing by the joining vector",
          body: "The denominator is \\(|\\vec{b}|\\), the length of the direction, not \\(|\\vec{a_2} - \\vec{a_1}|\\).",
        },
        {
          title: "Using a dot product on top",
          body: "The top is the length of a cross product, \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|\\). A dot product there gives a number with no meaning for this distance.",
        },
      ],
    },
  ],
};
