import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_TG_LINES_NOTE: SubtopicNote = {
  subtopicName: "Lines and Planes in Space",
  title: "Lines and Planes in Space",
  oneLineDefinition:
    "Direction cosines and ratios, the equation of a line in space, the angle between two lines or two planes, and the distance between parallel lines or parallel planes.",
  whyItMatters:
    "This page has 13 questions, three or four every year. Four are on direction cosines and ratios, two on the equation of a line, three on the angle between two lines or two planes, and four on distances: three between parallel lines and one between parallel planes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmtg-direction",
      name: "Direction cosines and direction ratios",
      intuition:
        "The direction of a line in space is fixed by the angles it makes with the three axes. Their cosines, the direction cosines, are the components of a unit vector along the line, so their squares add to 1. Any three numbers in the same proportion, the direction ratios, describe the same direction; dividing them by their length gives back the cosines.",
      definition:
        "- **Direction cosines** l, m, n: the cosines of the angles α, β, γ with the x, y and z axes. \\(l^2 + m^2 + n^2 = 1\\).\n" +
        "- So \\(\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2\\), and \\(\\cos 2\\alpha + \\cos 2\\beta + \\cos 2\\gamma = -1\\).\n" +
        "- **Direction ratios** a, b, c: any numbers proportional to l, m, n, a negative multiple included.\n" +
        "- From ratios to cosines: divide each by \\(\\sqrt{a^2 + b^2 + c^2}\\).\n" +
        "- Line through two points: ratios are the differences of their coordinates.\n" +
        "- A line perpendicular to two lines has the direction of the cross product of their direction ratios.",
      formula: {
        label: "Direction cosines from direction ratios",
        latex: "l = \\frac{a}{\\sqrt{a^2 + b^2 + c^2}}, \\ m = \\frac{b}{\\sqrt{a^2 + b^2 + c^2}}, \\ n = \\frac{c}{\\sqrt{a^2 + b^2 + c^2}}, \\qquad l^2 + m^2 + n^2 = 1",
      },
      authoredExample: {
        prompt: "Find the direction cosines of a line with direction ratios 2, −3, 6.",
        steps: [
          "Length: \\(\\sqrt{4 + 9 + 36} = 7\\).",
          "Divide each ratio by 7.",
        ],
        answer: "\\(\\dfrac{2}{7}, -\\dfrac{3}{7}, \\dfrac{6}{7}\\)",
      },
      selfCheckExample: {
        prompt: "A line makes 90° with the x-axis and 60° with the y-axis. Find the cosine of its angle with the z-axis.",
        steps: [
          "\\(0 + \\dfrac{1}{4} + n^2 = 1\\).",
        ],
        answer: "\\(n = \\pm\\dfrac{\\sqrt{3}}{2}\\)",
      },
      practiceSet: [
        { prompt: "Direction ratios of the line through (1, 2, 3) and (4, 6, 3).", answer: "3, 4, 0" },
        { prompt: "Direction cosines of that line.", answer: "\\(\\dfrac{3}{5}, \\dfrac{4}{5}, 0\\)" },
        { prompt: "Direction of a line perpendicular to lines with ratios 1, 0, 0 and 0, 1, 0.", answer: "0, 0, 1" },
      ],
      pyqExampleId: "eec93e6d-deb4-48d9-99f0-7a9f9c2642c9",
      traps: [
        {
          title: "Ratios can change sign",
          body: "Direction ratios are fixed only up to a multiple, and the multiple may be negative. Ratios of the opposite sign describe the same line.",
        },
        {
          title: "Only cosines square to 1",
          body: "l² + m² + n² = 1 holds for direction cosines, not for ratios. Divide by the length before using it.",
        },
        {
          title: "The three angles are tied",
          body: "A line cannot make any three angles it likes with the axes: the squared cosines must add to 1. Two angles fix the third up to a sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmtg-line-equation",
      name: "The equation of a line in space",
      intuition:
        "A line in space is fixed by one point on it and its direction. In vector form, every point is the given point plus some multiple of the direction vector. In Cartesian form the same fact reads: the changes in x, y and z from the given point are in the ratio of the direction ratios.",
      definition:
        "- **Vector form:** \\(\\vec{r} = \\vec{a} + \\lambda\\vec{b}\\), through the point with position vector \\(\\vec{a}\\), along \\(\\vec{b}\\).\n" +
        "- **Cartesian form:** \\(\\dfrac{x - x_1}{a} = \\dfrac{y - y_1}{b} = \\dfrac{z - z_1}{c}\\).\n" +
        "- **Through two points:** use either point as \\(\\vec{a}\\), and their difference as \\(\\vec{b}\\).\n" +
        "- Before reading direction ratios from a Cartesian form, make the coefficient of each variable +1: \\(\\dfrac{4 - y}{2}\\) is \\(\\dfrac{y - 4}{-2}\\).\n" +
        "- A point lies on the line when it gives the same λ in all three fractions.",
      formula: {
        label: "Line through a point along a direction",
        latex: "\\vec{r} = \\vec{a} + \\lambda\\vec{b}, \\qquad \\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}",
      },
      authoredExample: {
        prompt: "Find the vector equation of the line through (1, 0, 2) and (3, 4, 5).",
        steps: [
          "Direction: \\((3 - 1, 4 - 0, 5 - 2) = (2, 4, 3)\\).",
          "Through (1, 0, 2).",
        ],
        answer: "\\(\\vec{r} = (\\hat{i} + 2\\hat{k}) + \\lambda(2\\hat{i} + 4\\hat{j} + 3\\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Read the direction ratios of \\(\\dfrac{x - 1}{2} = \\dfrac{3 - y}{4} = \\dfrac{z}{5}\\).",
        steps: [
          "Rewrite the middle fraction as \\(\\dfrac{y - 3}{-4}\\).",
        ],
        answer: "2, −4, 5",
      },
      practiceSet: [
        { prompt: "Cartesian form of \\(\\vec{r} = (\\hat{i} - \\hat{j} + \\hat{k}) + \\lambda(2\\hat{i} + 3\\hat{j} - \\hat{k})\\).", answer: "\\(\\dfrac{x - 1}{2} = \\dfrac{y + 1}{3} = \\dfrac{z - 1}{-1}\\)" },
        { prompt: "Does (3, 2, 4) lie on \\(\\dfrac{x - 1}{2} = \\dfrac{y - 1}{1} = \\dfrac{z - 2}{2}\\)?", answer: "Yes: each fraction is 1" },
        { prompt: "A point on \\(\\vec{r} = (2\\hat{i} + \\hat{k}) + \\lambda(\\hat{i} - \\hat{j})\\) other than (2, 0, 1).", answer: "For example (3, −1, 1), at λ = 1" },
      ],
      pyqExampleId: "cfb9622e-77a1-46a2-b0bf-31bba28b0493",
      traps: [
        {
          title: "Direction is a difference",
          body: "The direction of the line through two points is one point minus the other. Adding them gives a vector that has nothing to do with the line.",
        },
        {
          title: "Make each variable plus one",
          body: "In (4 − y)/2 the y has coefficient −1, so the direction ratio for y is −2, not 2.",
        },
        {
          title: "Many equations, one line",
          body: "Any point of the line and any multiple of its direction give a correct equation. Two answers that look different can describe the same line; check one point and the direction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmtg-angles",
      name: "Angle between two lines, and between two planes",
      intuition:
        "The angle between two lines is the angle between their direction vectors, found from the dot product. The angle between two planes is the angle between their normals, the vectors made of the coefficients of x, y and z. Perpendicular means the dot product is zero; parallel means the vectors are proportional.",
      definition:
        "- Lines with direction ratios \\((a_1, b_1, c_1)\\) and \\((a_2, b_2, c_2)\\): \\(\\cos\\theta = \\dfrac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}\\).\n" +
        "- Perpendicular: \\(a_1a_2 + b_1b_2 + c_1c_2 = 0\\). Parallel: proportional ratios.\n" +
        "- The plane \\(a x + b y + c z = d\\) has normal \\((a, b, c)\\). The angle between two planes uses the same formula on their normals.\n" +
        "- A line written as x = py + q, z = ry + s is \\(\\dfrac{x - q}{p} = \\dfrac{y}{1} = \\dfrac{z - s}{r}\\): direction ratios p, 1, r.",
      formula: {
        label: "Angle between two directions",
        latex: "\\cos\\theta = \\frac{|a_1a_2 + b_1b_2 + c_1c_2|}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\,\\sqrt{a_2^2 + b_2^2 + c_2^2}}",
      },
      authoredExample: {
        prompt: "Find the angle between lines with direction ratios 1, 2, 2 and 2, −1, 2.",
        steps: [
          "Dot product: 2 − 2 + 4 = 4. Lengths: 3 and 3.",
          "\\(\\cos\\theta = \\dfrac{4}{9}\\).",
        ],
        answer: "\\(\\cos^{-1}\\dfrac{4}{9}\\)",
      },
      selfCheckExample: {
        prompt: "Are lines with direction ratios 1, −1, 2 and 3, 1, −1 perpendicular?",
        steps: [
          "Dot product: 3 − 1 − 2.",
        ],
        answer: "Yes: it is 0",
      },
      practiceSet: [
        { prompt: "Angle between the planes x + 2y + 2z = 1 and 2x + y − 2z = 3.", answer: "90°" },
        { prompt: "Direction ratios of the line x = 2y + 1, z = 3y − 2.", answer: "2, 1, 3" },
        { prompt: "Angle between lines with direction ratios 1, 0, 0 and 1, 1, 0.", answer: "45°" },
      ],
      pyqExampleId: "d291e10e-5765-4d16-85a6-edbd9c34162f",
      traps: [
        {
          title: "Use the absolute value",
          body: "The angle between two lines is taken as acute, so use the size of the dot product. A negative cosine gives the obtuse partner of the same angle.",
        },
        {
          title: "Normals, not constants",
          body: "The angle between planes comes from the coefficients of x, y and z. The constant terms only move a plane, never turn it.",
        },
        {
          title: "Hidden 1 in the direction",
          body: "When x and z are written in terms of y, y itself is the parameter, so its direction ratio is 1. Leaving it out drops a term from the dot product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmtg-distance",
      name: "Distances: parallel lines, skew lines and parallel planes",
      intuition:
        "Two parallel lines stay the same distance apart everywhere. Join a point of one to a point of the other: the part of that joining vector at right angles to the lines is the distance, and the cross product with the direction picks out exactly that part. Two parallel planes are the same: the distance is how far apart they sit along their common normal.",
      definition:
        "- **Parallel lines** \\(\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}\\) and \\(\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}\\): \\(d = \\dfrac{|\\vec{b} \\times (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}|}\\). Directions in proportion, such as \\(\\vec{b}\\) and \\(2\\vec{b}\\), mean parallel.\n" +
        "- **Skew lines** with directions \\(\\vec{b}_1\\), \\(\\vec{b}_2\\): \\(d = \\dfrac{|(\\vec{b}_1 \\times \\vec{b}_2) \\cdot (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}_1 \\times \\vec{b}_2|}\\). A distance of 0 means the lines meet.\n" +
        "- **Parallel planes** \\(ax + by + cz + d_1 = 0\\) and \\(ax + by + cz + d_2 = 0\\): distance \\(\\dfrac{|d_1 - d_2|}{\\sqrt{a^2 + b^2 + c^2}}\\).\n" +
        "- **Point to plane:** \\(\\dfrac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}\\).",
      formula: {
        label: "Distance between parallel lines",
        latex: "d = \\frac{|\\vec{b} \\times (\\vec{a}_2 - \\vec{a}_1)|}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the distance between \\(\\vec{r} = \\lambda(\\hat{i} + 2\\hat{j} + 2\\hat{k})\\) and \\(\\vec{r} = 3\\hat{i} + \\mu(\\hat{i} + 2\\hat{j} + 2\\hat{k})\\).",
        steps: [
          "Parallel, with \\(\\vec{b} = (1, 2, 2)\\), \\(|\\vec{b}| = 3\\), and \\(\\vec{a}_2 - \\vec{a}_1 = (3, 0, 0)\\).",
          "\\((1, 2, 2) \\times (3, 0, 0) = (0, 6, -6)\\), of length \\(6\\sqrt{2}\\).",
          "Divide by 3.",
        ],
        answer: "\\(2\\sqrt{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the distance between the planes x + 2y + 2z = 1 and x + 2y + 2z = 7.",
        steps: [
          "Same normal, length \\(\\sqrt{1 + 4 + 4} = 3\\). The constants differ by 6.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Distance between the skew lines \\(\\vec{r} = \\lambda\\hat{i}\\) and \\(\\vec{r} = \\hat{j} + \\mu\\hat{k}\\).", answer: "1" },
        { prompt: "Distance of the origin from the plane 2x + y − 2z = 9.", answer: "3" },
        { prompt: "Are lines with directions (1, 2, 3) and (2, 4, 6) parallel?", answer: "Yes: the second is twice the first" },
      ],
      pyqExampleId: "2b02e5bc-b391-48b8-80b2-e741fd7375a7",
      traps: [
        {
          title: "Parallel lines need their own formula",
          body: "For parallel lines b₁ × b₂ is the zero vector, so the skew-lines formula divides by zero. Use the parallel formula with a single direction.",
        },
        {
          title: "Match the normals first",
          body: "Before subtracting the constants of two planes, make their x, y and z coefficients identical. 2x + 2y + 2z = 3 and x + y + z = 1 must be put on the same scale first.",
        },
        {
          title: "Constants on the same side",
          body: "The formula |d₁ − d₂| needs both planes written as ax + by + cz + d = 0. For x + y + z = 4 the constant is −4, not 4; mixing the two forms adds where it should subtract.",
        },
      ],
    },
  ],
};
