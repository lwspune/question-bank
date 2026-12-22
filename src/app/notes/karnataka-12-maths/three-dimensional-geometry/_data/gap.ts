import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_TG_GAP_NOTE: SubtopicNote = {
  subtopicName: "Shortest Distance Between Two Lines",
  title: "Shortest Distance Between Two Lines",
  oneLineDefinition:
    "The shortest distance between two lines is the length of the segment perpendicular to both; skew lines use a cross product and a dot product, parallel lines a cross product alone.",
  whyItMatters:
    "1 question so far: question 37 of 2026 Exam 2, a 3-mark answer asking for the distance between two parallel lines given in vector form. The skew-lines formula has not been asked in these papers, but the NCERT book teaches it first and it is the natural 3-mark or 5-mark question for any later paper.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamtg-skewsd",
      name: "Skew lines and the shortest distance formula",
      intuition:
        "Skew lines are lines in space that are not parallel and never meet, like a diagonal across a ceiling and a diagonal down a wall. The shortest segment joining them is perpendicular to both, so it runs along \\(\\vec{b_1} \\times \\vec{b_2}\\). Join any point of one line to any point of the other, and the part of that joining vector along \\(\\vec{b_1} \\times \\vec{b_2}\\) is the shortest distance.",
      definition:
        "- Lines that intersect have shortest distance 0. Lines that are neither parallel nor intersecting are skew lines; they do not lie in one plane.\n" +
        "- For skew lines the line of shortest distance is perpendicular to both lines.\n" +
        "The working, one step a line:\n" +
        "- Name \\(\\vec{a_1}, \\vec{b_1}\\) from \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b_1}\\) and \\(\\vec{a_2}, \\vec{b_2}\\) from \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b_2}\\).\n" +
        "- Find \\(\\vec{a_2} - \\vec{a_1}\\).\n" +
        "- Find \\(\\vec{b_1} \\times \\vec{b_2}\\) as a determinant, then its length.\n" +
        "- Find the dot product \\((\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1})\\), divide by the length, take the modulus, and write \"units\".",
      formula: {
        label: "Shortest distance between skew lines",
        latex: "d = \\left|\\frac{(\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1})}{|\\vec{b_1} \\times \\vec{b_2}|}\\right|",
        symbols: [
          { symbol: "\\(\\vec{a_1}, \\vec{a_2}\\)", meaning: "position vectors of a point on each line" },
          { symbol: "\\(\\vec{b_1}, \\vec{b_2}\\)", meaning: "vectors along the two lines" },
        ],
      },
      authoredExample: {
        prompt: "Find the shortest distance between the lines \\(\\vec{r} = (\\hat{i} + 2\\hat{k}) + \\lambda(\\hat{i} + 2\\hat{j} - \\hat{k})\\) and \\(\\vec{r} = (3\\hat{i} + \\hat{j}) + \\mu(2\\hat{i} - \\hat{j} + \\hat{k})\\).",
        steps: [
          "\\(\\vec{a_1} = \\hat{i} + 2\\hat{k}\\), \\(\\vec{b_1} = \\hat{i} + 2\\hat{j} - \\hat{k}\\); \\(\\vec{a_2} = 3\\hat{i} + \\hat{j}\\), \\(\\vec{b_2} = 2\\hat{i} - \\hat{j} + \\hat{k}\\).",
          "\\(\\vec{a_2} - \\vec{a_1} = 2\\hat{i} + \\hat{j} - 2\\hat{k}\\).",
          "\\(\\vec{b_1} \\times \\vec{b_2} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & 2 & -1 \\\\ 2 & -1 & 1 \\end{vmatrix} = \\hat{i}(2 - 1) - \\hat{j}(1 + 2) + \\hat{k}(-1 - 4) = \\hat{i} - 3\\hat{j} - 5\\hat{k}\\).",
          "\\(|\\vec{b_1} \\times \\vec{b_2}| = \\sqrt{1 + 9 + 25} = \\sqrt{35}\\).",
          "\\((\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) = 2 - 3 + 10 = 9\\).",
        ],
        answer: "\\(d = \\dfrac{9}{\\sqrt{35}}\\) units",
      },
      selfCheckExample: {
        prompt: "Find \\(\\vec{b_1} \\times \\vec{b_2}\\) for \\(\\vec{b_1} = \\hat{i} + \\hat{j}\\) and \\(\\vec{b_2} = \\hat{j} + \\hat{k}\\).",
        steps: ["\\(\\hat{i}(1 \\cdot 1 - 0 \\cdot 1) - \\hat{j}(1 \\cdot 1 - 0 \\cdot 0) + \\hat{k}(1 \\cdot 1 - 1 \\cdot 0)\\)."],
        answer: "\\(\\hat{i} - \\hat{j} + \\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "For two skew lines, \\((\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) = -12\\) and \\(|\\vec{b_1} \\times \\vec{b_2}| = 6\\). Find the shortest distance.", answer: "\\(\\dfrac{|-12|}{6} = 2\\) units" },
        { prompt: "Two lines that are not parallel give \\((\\vec{b_1} \\times \\vec{b_2}) \\cdot (\\vec{a_2} - \\vec{a_1}) = 0\\). What does this tell you?", answer: "The shortest distance is 0, so the lines intersect" },
      ],
      traps: [
        {
          title: "The minus sign on the j term",
          body: "In the determinant the \\(\\hat{j}\\) term is subtracted: \\(-\\hat{j}(\\ldots)\\). Writing it with a plus sign changes the cross product and every line after it.",
        },
        {
          title: "Reporting a negative distance",
          body: "The dot product may be negative. A distance is its modulus divided by \\(|\\vec{b_1} \\times \\vec{b_2}|\\), so the answer is never below 0.",
        },
        {
          title: "Dividing by the wrong length",
          body: "The denominator is the length of the cross product \\(\\vec{b_1} \\times \\vec{b_2}\\), not \\(|\\vec{a_2} - \\vec{a_1}|\\) and not \\(|\\vec{b_1}|\\,|\\vec{b_2}|\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamtg-parallelsd",
      name: "Distance between parallel lines",
      intuition:
        "Parallel lines share one direction \\(\\vec{b}\\), so \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\) and the skew formula breaks. Instead, the joining vector \\(\\vec{a_2} - \\vec{a_1}\\) and \\(\\vec{b}\\) make a parallelogram. Its area is \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|\\) and its base is \\(|\\vec{b}|\\), so its height, the gap between the lines, is area divided by base.",
      definition:
        "- Parallel lines lie in one plane. The distance between them is the length of the perpendicular from a point of one line to the other.\n" +
        "- For \\(\\vec{r} = \\vec{a_1} + \\lambda\\vec{b}\\) and \\(\\vec{r} = \\vec{a_2} + \\mu\\vec{b}\\): \\(d = \\dfrac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}\\).\n" +
        "- If the two direction vectors are multiples of each other, the lines are parallel: take either one as \\(\\vec{b}\\).\n" +
        "- \\(\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})\\) and \\((\\vec{a_2} - \\vec{a_1}) \\times \\vec{b}\\) differ only in sign, so they have the same length.\n" +
        "- A 3-mark answer shows: why the lines are parallel, \\(\\vec{a_2} - \\vec{a_1}\\), the cross product, both lengths, and \\(d\\) with \"units\".",
      formula: {
        label: "Distance between parallel lines",
        latex: "d = \\frac{|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|}{|\\vec{b}|}",
        symbols: [
          { symbol: "\\(\\vec{b}\\)", meaning: "the common direction of the two lines" },
          { symbol: "\\(\\vec{a_1}, \\vec{a_2}\\)", meaning: "position vectors of a point on each line" },
        ],
      },
      authoredExample: {
        prompt: "Find the distance between the lines \\(\\vec{r} = (2\\hat{i} - \\hat{j} + \\hat{k}) + \\lambda(\\hat{i} - 2\\hat{j} + 2\\hat{k})\\) and \\(\\vec{r} = (-\\hat{i} + 3\\hat{j} + 2\\hat{k}) + \\mu(2\\hat{i} - 4\\hat{j} + 4\\hat{k})\\).",
        steps: [
          "\\(2\\hat{i} - 4\\hat{j} + 4\\hat{k} = 2(\\hat{i} - 2\\hat{j} + 2\\hat{k})\\), so the lines are parallel. Take \\(\\vec{b} = \\hat{i} - 2\\hat{j} + 2\\hat{k}\\), \\(|\\vec{b}| = \\sqrt{1 + 4 + 4} = 3\\).",
          "\\(\\vec{a_2} - \\vec{a_1} = (-\\hat{i} + 3\\hat{j} + 2\\hat{k}) - (2\\hat{i} - \\hat{j} + \\hat{k}) = -3\\hat{i} + 4\\hat{j} + \\hat{k}\\).",
          "\\(\\vec{b} \\times (\\vec{a_2} - \\vec{a_1}) = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 1 & -2 & 2 \\\\ -3 & 4 & 1 \\end{vmatrix} = \\hat{i}(-2 - 8) - \\hat{j}(1 + 6) + \\hat{k}(4 - 6) = -10\\hat{i} - 7\\hat{j} - 2\\hat{k}\\).",
          "Its length is \\(\\sqrt{100 + 49 + 4} = \\sqrt{153} = 3\\sqrt{17}\\).",
          "\\(d = \\dfrac{3\\sqrt{17}}{3}\\).",
        ],
        answer: "\\(d = \\sqrt{17}\\) units",
      },
      selfCheckExample: {
        prompt: "Are lines along \\(4\\hat{i} - 2\\hat{j} + 6\\hat{k}\\) and \\(-2\\hat{i} + \\hat{j} - 3\\hat{k}\\) parallel?",
        steps: ["\\(4\\hat{i} - 2\\hat{j} + 6\\hat{k} = -2(-2\\hat{i} + \\hat{j} - 3\\hat{k})\\)."],
        answer: "Yes, one direction is a multiple of the other",
      },
      practiceSet: [
        { prompt: "For two parallel lines along \\(\\vec{b} = 2\\hat{i} + 2\\hat{j} - \\hat{k}\\), \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})| = 15\\). Find the distance between them.", answer: "\\(|\\vec{b}| = 3\\), so \\(d = 5\\) units" },
        { prompt: "Why can the skew-lines formula not be used for two parallel lines?", answer: "Their directions are parallel, so \\(\\vec{b_1} \\times \\vec{b_2} = \\vec{0}\\) and the formula would divide by 0" },
      ],
      pyqExampleId: "50c644d2-b045-4594-ab78-6a6161f00047",
      traps: [
        {
          title: "Not checking for parallel lines first",
          body: "Compare the two direction vectors before choosing a formula. Equal or proportional directions mean the parallel-lines formula; the skew formula gives 0 over 0.",
        },
        {
          title: "A dot product on top",
          body: "For parallel lines the top is the length of a cross product, \\(|\\vec{b} \\times (\\vec{a_2} - \\vec{a_1})|\\). A dot product there is the wrong quantity.",
        },
        {
          title: "Using a different multiple in each step",
          body: "If you take \\(\\vec{b} = 2\\hat{i} - 4\\hat{j} + 4\\hat{k}\\) in the cross product, divide by its length 6, not by 3. Use one choice of \\(\\vec{b}\\) in both places.",
        },
      ],
    },
  ],
};
