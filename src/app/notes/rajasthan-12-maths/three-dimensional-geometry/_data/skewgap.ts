import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_TG_SKEWGAP_NOTE: SubtopicNote = {
  subtopicName: "Shortest Distance Between Two Lines",
  title: "Shortest Distance Between Two Lines",
  oneLineDefinition:
    "The shortest distance between two lines runs along their common perpendicular: for skew lines it uses the cross product of the two directions, and for parallel lines the cross product of the direction with the joining vector.",
  whyItMatters:
    "2 questions, both long written answers: 1 in 2020 and 1 in 2025. The 2020 paper (old syllabus, a 6-mark question) asked two parts, a skew pair in Cartesian form and a parallel pair in vector form. The 2025 paper's question 19 OR asked a skew pair in Cartesian form; the 2026 paper then asked the angle between the very same two lines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmtg-skewsd",
      name: "Skew lines: the shortest distance formula",
      intuition:
        "Skew lines never meet and are not parallel, so they lie in different planes. The shortest bridge between them is at right angles to both, which means it runs along \\(\\vec{b_1} \\times \\vec{b_2}\\). Join any point of one line to any point of the other; the part of that joining vector along the bridge is the distance, and a dot product with the unit vector of the bridge picks it out.",
      definition:
        "The steps a full written answer shows, one a line:\n" +
        "- Write the lines as \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\), and name all four vectors. From Cartesian form, the numerators give the points and the denominators the directions.\n" +
        "- Find \\(\\vec{a_2} - \\vec{a_1}\\).\n" +
        "- Find \\(\\vec{b_1} \\times \\vec{b_2}\\) by the determinant, then its length.\n" +
        "- Find \\((\\vec{a_2} - \\vec{a_1}) \\cdot (\\vec{b_1} \\times \\vec{b_2})\\).\n" +
        "- Divide, take the modulus, rationalise if you like, and end with \"units\".\n" +
        "- If the dot product is 0 (and the lines are not parallel), the distance is 0 and the lines intersect.",
      formula: {
        label: "Shortest distance between skew lines",
        latex: "d = \\left|\\frac{(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1})}{|\\vec{b_1} \\times \\vec{b_2}|}\\right|",
        symbols: [
          { symbol: "\\(\\vec{a_1}, \\vec{a_2}\\)", meaning: "position vectors of a point on each line" },
          { symbol: "\\(\\vec{b_1}, \\vec{b_2}\\)", meaning: "the directions of the two lines" },
        ],
      },
      authoredExample: {
        prompt: "Find the shortest distance between \\(\\vec{r} = (\\hat{i} - 2\\hat{k}) + \\lambda(\\hat{i} + 2\\hat{j} - \\hat{k})\\) and \\(\\vec{r} = (3\\hat{i} + \\hat{j}) + \\mu(2\\hat{i} - \\hat{j} + \\hat{k})\\).",
        steps: [
          "\\(\\vec{a_1} = \\hat{i} - 2\\hat{k}\\), \\(\\vec{b_1} = \\hat{i} + 2\\hat{j} - \\hat{k}\\); \\(\\vec{a_2} = 3\\hat{i} + \\hat{j}\\), \\(\\vec{b_2} = 2\\hat{i} - \\hat{j} + \\hat{k}\\).",
          "\\(\\vec{a_2} - \\vec{a_1} = 2\\hat{i} + \\hat{j} + 2\\hat{k}\\).",
          "\\(\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & -1 \\\\ 2 & -1 & 1 \\end{vmatrix} = (2 - 1)\\hat{i} - (1 + 2)\\hat{j} + (-1 - 4)\\hat{k} = \\hat{i} - 3\\hat{j} - 5\\hat{k}\\).",
          "\\(|\\vec{b_1} \\times \\vec{b_2}| = \\sqrt{1 + 9 + 25} = \\sqrt{35}\\).",
          "\\((\\vec{a_2} - \\vec{a_1}) \\cdot (\\vec{b_1} \\times \\vec{b_2}) = 2 - 3 - 10 = -11\\).",
          "\\(d = \\dfrac{|-11|}{\\sqrt{35}} = \\dfrac{11}{\\sqrt{35}}\\).",
        ],
        answer: "\\(\\dfrac{11}{\\sqrt{35}}\\) units",
      },
      selfCheckExample: {
        prompt: "For two skew lines, \\(\\vec{a_2} - \\vec{a_1} = \\hat{i} + 2\\hat{j} - 2\\hat{k}\\) and \\(\\vec{b_1} \\times \\vec{b_2} = 2\\hat{i} - 2\\hat{j} + \\hat{k}\\). Find the shortest distance.",
        steps: ["Dot product \\(2 - 4 - 2 = -4\\); length \\(\\sqrt{4 + 4 + 1} = 3\\)."],
        answer: "\\(\\dfrac{4}{3}\\) units",
      },
      practiceSet: [
        { prompt: "Find the shortest distance between \\(\\vec{r} = (\\hat{i} + \\hat{j}) + \\lambda(\\hat{i} - \\hat{k})\\) and \\(\\vec{r} = (2\\hat{i} + 3\\hat{j} - \\hat{k}) + \\mu\\hat{j}\\).", answer: "\\(\\vec{b_1} \\times \\vec{b_2} = \\hat{i} + \\hat{k}\\) and \\(\\vec{a_2} - \\vec{a_1} = \\hat{i} + 2\\hat{j} - \\hat{k}\\); the dot product is 0, so the distance is 0 and the lines intersect" },
        { prompt: "What are skew lines?", answer: "Lines in space that are neither parallel nor intersecting; they lie in different planes" },
      ],
      pyqExampleId: "4cdfdda7-e178-4bac-89e8-82c0d9c0e7e8",
      traps: [
        {
          title: "The sign of the middle term",
          body: "The \\(\\hat{j}\\) term of the determinant is \\(-(a_1c_2 - c_1a_2)\\). Dropping that minus sign is the most common reason a distance comes out wrong.",
        },
        {
          title: "A point read with the wrong sign",
          body: "From \\(\\dfrac{x + 4}{3}\\) the point has \\(x_1 = -4\\). A sign slip here spoils \\(\\vec{a_2} - \\vec{a_1}\\) and every line after it.",
        },
        {
          title: "Leaving the distance negative",
          body: "The dot product may be negative; the distance is its modulus divided by the length of the cross product. A distance is never negative, and the answer ends with \"units\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmtg-parallelsd",
      name: "Distance between parallel lines",
      intuition:
        "Parallel lines have one direction, so \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\) and the skew formula would divide by zero. Picture the joining vector and the common direction as two sides of a parallelogram: its area is the length of their cross product, its base is the length of the direction, and the gap between the lines is the height, area over base.",
      definition:
        "- Two lines are parallel when their directions are proportional; take either one as \\(\\vec{b}\\).\n" +
        "- Parallel lines lie in one plane.\n" +
        "- For \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b}\\): \\(d = \\dfrac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}\\).\n" +
        "- Look at the two directions first: they decide which of the two formulas to use.",
      formula: {
        label: "Distance between parallel lines",
        latex: "d = \\frac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the distance between \\(\\vec{r} = (2\\hat{i} - \\hat{j} + \\hat{k}) + \\lambda(\\hat{i} + 2\\hat{j} - 2\\hat{k})\\) and \\(\\vec{r} = (4\\hat{i} + \\hat{j} - 3\\hat{k}) + \\mu(\\hat{i} + 2\\hat{j} - 2\\hat{k})\\).",
        steps: [
          "One direction: \\(\\vec{b} = \\hat{i} + 2\\hat{j} - 2\\hat{k}\\), \\(|\\vec{b}| = \\sqrt{1 + 4 + 4} = 3\\).",
          "\\(\\vec{a_2} - \\vec{a_1} = 2\\hat{i} + 2\\hat{j} - 4\\hat{k}\\).",
          "\\(\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & -2 \\\\ 2 & 2 & -4 \\end{vmatrix} = (-8 + 4)\\hat{i} - (-4 + 4)\\hat{j} + (2 - 4)\\hat{k} = -4\\hat{i} - 2\\hat{k}\\).",
          "Its length is \\(\\sqrt{16 + 4} = 2\\sqrt{5}\\).",
          "\\(d = \\dfrac{2\\sqrt{5}}{3}\\).",
        ],
        answer: "\\(\\dfrac{2\\sqrt{5}}{3}\\) units",
      },
      selfCheckExample: {
        prompt: "Are lines along \\(2\\hat{i} - 4\\hat{j} + 6\\hat{k}\\) and \\(-\\hat{i} + 2\\hat{j} - 3\\hat{k}\\) parallel?",
        steps: ["\\(2\\hat{i} - 4\\hat{j} + 6\\hat{k} = -2(-\\hat{i} + 2\\hat{j} - 3\\hat{k})\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "For two parallel lines, \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})| = 15\\) and \\(\\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\). Find the distance between them.", answer: "\\(|\\vec{b}| = 3\\), so \\(d = 5\\) units" },
        { prompt: "Why can the skew-lines formula not be used for parallel lines?", answer: "For parallel lines \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\), so the formula would divide by 0" },
      ],
      pyqExampleId: "9ce35dc7-a388-4873-b0ee-786dbc4e7a41",
      traps: [
        {
          title: "Using the skew formula on parallel lines",
          body: "When both lines share one direction, \\(\\vec{b_1} \\times \\vec{b_2}\\) is the zero vector. Spot the shared direction first and switch to the parallel formula.",
        },
        {
          title: "A dot product on top",
          body: "The top of the parallel formula is the length of a cross product, \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|\\), and the bottom is \\(|\\vec{b}|\\), not \\(|\\vec{a_2} - \\vec{a_1}|\\).",
        },
      ],
    },
  ],
};
