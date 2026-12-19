import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_VA_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Vector (Cross) Product",
  title: "Vector (Cross) Product",
  oneLineDefinition:
    "The cross product of two vectors is a vector at right angles to both, found from a 3 by 3 determinant, whose length is the area of the parallelogram they span.",
  whyItMatters:
    "20 questions: 5 in 2023, 5 in 2024, 2 in 2025 and 8 in 2026, of which 13 are MCQs, 4 are 2-mark answers and 3 are 5-mark answers. Seven test the rules: five on i, j and k (j × i = −k, i × k = −j) and two on b × a = −a × b. Six are scalar triple products, two of them 5-mark answers (12 in 2023, 13 in 2024), and i·(j × k) = 1 was set in both 2024 and 2026. The third 5-mark answer, in 2026, proves |a × b|² + (a·b)² = a²b².",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmva-crossrules",
      name: "Cross products of i, j, k and the rules",
      intuition:
        "Write i, j, k round a circle. Going forwards (i to j to k to i) gives the next one with a plus sign; going backwards gives it with a minus sign. Any vector crossed with itself gives the zero vector.",
      definition:
        "- \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), \\(\\hat{k} \\times \\hat{i} = \\hat{j}\\).\n" +
        "- \\(\\hat{j} \\times \\hat{i} = -\\hat{k}\\), \\(\\hat{k} \\times \\hat{j} = -\\hat{i}\\), \\(\\hat{i} \\times \\hat{k} = -\\hat{j}\\).\n" +
        "- \\(\\hat{i} \\times \\hat{i} = \\hat{j} \\times \\hat{j} = \\hat{k} \\times \\hat{k} = \\vec{0}\\), and \\(\\vec{a} \\times \\vec{a} = \\vec{0}\\) for every \\(\\vec{a}\\).\n" +
        "- **Order matters**: \\(\\vec{b} \\times \\vec{a} = -\\vec{a} \\times \\vec{b}\\). It distributes over addition: \\(\\vec{a} \\times (\\vec{b} + \\vec{c}) = \\vec{a} \\times \\vec{b} + \\vec{a} \\times \\vec{c}\\).\n" +
        "- So in a sum like \\(\\vec{a} \\times \\vec{b} + \\vec{b} \\times \\vec{a}\\) the terms cancel in pairs.",
      formula: {
        label: "Cyclic rule",
        latex: "\\hat{i} \\times \\hat{j} = \\hat{k},\\; \\hat{j} \\times \\hat{k} = \\hat{i},\\; \\hat{k} \\times \\hat{i} = \\hat{j},\\quad \\vec{b} \\times \\vec{a} = -\\,\\vec{a} \\times \\vec{b}",
      },
      authoredExample: {
        prompt: "Find \\((\\hat{i} + \\hat{j}) \\times \\hat{k}\\).",
        steps: [
          "Distribute: \\(\\hat{i} \\times \\hat{k} + \\hat{j} \\times \\hat{k}\\).",
          "\\(\\hat{i} \\times \\hat{k} = -\\hat{j}\\) (backwards) and \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\) (forwards).",
        ],
        answer: "\\(\\hat{i} - \\hat{j}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\hat{j} \\times 2\\hat{k}\\).",
        steps: ["Take the 2 out: \\(2(\\hat{j} \\times \\hat{k})\\)."],
        answer: "\\(2\\hat{i}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\hat{k} \\times \\hat{i}\\).", answer: "\\(\\hat{j}\\)" },
        { prompt: "Find \\(\\hat{i} \\times \\hat{i} + \\hat{j} \\times \\hat{k}\\).", answer: "\\(\\hat{i}\\)" },
        { prompt: "Simplify \\((\\vec{a} - \\vec{b}) \\times (\\vec{a} + \\vec{b})\\).", answer: "\\(2\\,\\vec{a} \\times \\vec{b}\\)" },
      ],
      pyqExampleId: "a3400c41-c7ee-4ff0-9c0a-14fc69b130e6",
      traps: [
        {
          title: "i × i is not 1",
          body: "\\(\\hat{i} \\times \\hat{i} = \\vec{0}\\). The 1 belongs to the dot product \\(\\hat{i} \\cdot \\hat{i}\\).",
        },
        {
          title: "Going round the wrong way",
          body: "\\(\\hat{j} \\times \\hat{i}\\) goes backwards, so it is \\(-\\hat{k}\\). The option \\(\\hat{k}\\) is the order reversed.",
        },
        {
          title: "Pulling out a scalar",
          body: "In \\((3\\hat{k} - 7\\hat{i}) \\times 2\\hat{k}\\), the \\(3\\hat{k}\\) part dies and \\(-14(\\hat{i} \\times \\hat{k}) = -14(-\\hat{j}) = 14\\hat{j}\\). Two minus signs make a plus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-crosscomp",
      name: "Cross product by determinant",
      intuition:
        "Put i, j, k in the top row and the two vectors in the rows below, then expand along the top row. The middle term carries a minus sign.",
      definition:
        "- \\(\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}\\).\n" +
        "- \\(= (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}\\).\n" +
        "- The result is perpendicular to both vectors. Check it: its dot product with each must be 0.\n" +
        "- A unit vector perpendicular to both is \\(\\pm\\dfrac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}\\).",
      formula: {
        label: "Cross product",
        latex: "\\vec{a} \\times \\vec{b} = (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}",
      },
      authoredExample: {
        prompt: "Find \\((2\\hat{i} - \\hat{j} + \\hat{k}) \\times (\\hat{i} + 3\\hat{j} - 2\\hat{k})\\).",
        steps: [
          "i part: \\((-1)(-2) - (1)(3) = -1\\).",
          "j part: \\(-[(2)(-2) - (1)(1)] = -(-5) = 5\\).",
          "k part: \\((2)(3) - (-1)(1) = 7\\).",
          "Check with the first vector: \\(-2 - 5 + 7 = 0\\).",
        ],
        answer: "\\(-\\hat{i} + 5\\hat{j} + 7\\hat{k}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\((\\hat{i} + \\hat{j}) \\times (\\hat{i} - \\hat{j})\\).",
        steps: ["\\(\\hat{i} \\times (-\\hat{j}) + \\hat{j} \\times \\hat{i} = -\\hat{k} - \\hat{k}\\)."],
        answer: "\\(-2\\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find a unit vector perpendicular to both \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{j} + \\hat{k}\\).", answer: "\\(\\pm\\dfrac{\\hat{i} - \\hat{j} + \\hat{k}}{\\sqrt{3}}\\)" },
        { prompt: "Find \\(|\\vec{a} \\times \\vec{b}|\\) for \\(\\vec{a} = \\hat{i} + 2\\hat{j}\\) and \\(\\vec{b} = 3\\hat{k}\\).", answer: "\\(3\\sqrt{5}\\)" },
      ],
      pyqExampleId: "268c56d8-3068-45b7-aef0-8de7316e7521",
      traps: [
        {
          title: "The minus sign on j",
          body: "The middle term is \\(-(a_1b_3 - a_3b_1)\\hat{j}\\). For \\((\\hat{i} + 3\\hat{j} - 2\\hat{k}) \\times (-\\hat{i} + 3\\hat{k})\\) it is \\(-(3 - 2)\\hat{j} = -\\hat{j}\\), and the answer is \\(9\\hat{i} - \\hat{j} + 3\\hat{k}\\). Forgetting the minus puts \\(+\\hat{j}\\) where \\(-\\hat{j}\\) belongs.",
        },
        {
          title: "A missing component",
          body: "Write \\(-\\hat{i} + 3\\hat{k}\\) as the row \\(-1, 0, 3\\). Skipping the 0 shifts the numbers into the wrong columns.",
        },
        {
          title: "Every sign flipped",
          body: "\\(\\vec{b} \\times \\vec{a}\\) is the negative of \\(\\vec{a} \\times \\vec{b}\\). If your answer is the exact negative of an option, check the order of the rows.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-area",
      name: "|a × b| as area and the sine of the angle",
      intuition:
        "The length of the cross product is base times height of the parallelogram the two vectors make, so it is the area. Half of it is the triangle.",
      definition:
        "- \\(|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta\\), so \\(\\sin\\theta = \\dfrac{|\\vec{a} \\times \\vec{b}|}{|\\vec{a}||\\vec{b}|}\\).\n" +
        "- Area of the parallelogram with adjacent sides \\(\\vec{a}, \\vec{b}\\) is \\(|\\vec{a} \\times \\vec{b}|\\).\n" +
        "- Area of a triangle with two sides \\(\\vec{a}, \\vec{b}\\) is \\(\\dfrac{1}{2}|\\vec{a} \\times \\vec{b}|\\); for vertices A, B, C use \\(\\dfrac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|\\).\n" +
        "- With \\(\\vec{a} \\cdot \\vec{b} = ab\\cos\\theta\\): \\(|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = a^2b^2(\\sin^2\\theta + \\cos^2\\theta) = a^2b^2\\).",
      formula: {
        label: "Area and angle",
        latex: "|\\vec{a} \\times \\vec{b}| = ab\\sin\\theta, \\quad \\text{triangle} = \\tfrac{1}{2}|\\vec{a} \\times \\vec{b}|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\(A(1, 1, 1)\\), \\(B(1, 2, 3)\\) and \\(C(2, 3, 1)\\).",
        steps: [
          "\\(\\overrightarrow{AB} = \\hat{j} + 2\\hat{k}\\) and \\(\\overrightarrow{AC} = \\hat{i} + 2\\hat{j}\\).",
          "\\(\\overrightarrow{AB} \\times \\overrightarrow{AC} = (0 - 4)\\hat{i} - (0 - 2)\\hat{j} + (0 - 1)\\hat{k} = -4\\hat{i} + 2\\hat{j} - \\hat{k}\\).",
          "Its length is \\(\\sqrt{16 + 4 + 1} = \\sqrt{21}\\); halve it.",
        ],
        answer: "\\(\\dfrac{\\sqrt{21}}{2}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the parallelogram with adjacent sides \\(2\\hat{i}\\) and \\(3\\hat{j}\\).",
        steps: ["\\(2\\hat{i} \\times 3\\hat{j} = 6\\hat{k}\\)."],
        answer: "6 square units",
      },
      practiceSet: [
        { prompt: "Find the sine of the angle between \\(\\hat{i}\\) and \\(\\hat{i} + \\hat{j}\\).", answer: "\\(\\dfrac{1}{\\sqrt{2}}\\)" },
        { prompt: "If \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 5\\) and \\(\\vec{a} \\cdot \\vec{b} = 6\\), find \\(|\\vec{a} \\times \\vec{b}|\\).", answer: "8" },
      ],
      pyqExampleId: "dd0e930f-a21f-4238-9d57-5a9ec2d47f2e",
      traps: [
        {
          title: "Halving for a parallelogram",
          body: "The parallelogram's area is the full \\(|\\vec{a} \\times \\vec{b}|\\). Only a triangle takes the half.",
        },
        {
          title: "Using the dot product for the sine",
          body: "\\(\\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\) is the cosine. The sine needs the length of the cross product on top.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-triple",
      name: "Scalar triple product",
      intuition:
        "Cross two of the vectors, then dot the result with the third. The answer is a number, and it equals one determinant built from all three vectors.",
      definition:
        "- \\(\\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}\\), written \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\).\n" +
        "- \\((\\vec{a} \\times \\vec{b}) \\cdot \\vec{c} = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c})\\): the dot and the cross can swap places.\n" +
        "- Moving the vectors round in order keeps the value: \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}] = [\\vec{b}\\;\\vec{c}\\;\\vec{a}]\\). Swapping two of them changes its sign.\n" +
        "- If two vectors are the same, the value is 0, so \\(\\vec{a} \\cdot (\\vec{a} \\times \\vec{b}) = 0\\). It is also 0 when the three vectors are coplanar.\n" +
        "- \\(\\hat{i} \\cdot (\\hat{j} \\times \\hat{k}) = 1\\).",
      formula: {
        label: "Scalar triple product",
        latex: "[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Find \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\) for \\(\\vec{a} = \\hat{i} + \\hat{j}\\), \\(\\vec{b} = \\hat{j} + \\hat{k}\\), \\(\\vec{c} = \\hat{k} + \\hat{i}\\).",
        steps: [
          "Rows: \\((1, 1, 0)\\), \\((0, 1, 1)\\), \\((1, 0, 1)\\).",
          "Expand: \\(1(1 - 0) - 1(0 - 1) + 0 = 1 + 1\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Find \\(\\hat{j} \\cdot (\\hat{k} \\times \\hat{i})\\).",
        steps: ["\\(\\hat{k} \\times \\hat{i} = \\hat{j}\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find \\(\\hat{j} \\cdot (\\hat{i} \\times \\hat{k})\\).", answer: "\\(-1\\)" },
        { prompt: "Are \\(\\hat{i} + \\hat{j}\\), \\(\\hat{j} + \\hat{k}\\) and \\(\\hat{i} - \\hat{k}\\) coplanar?", answer: "Yes, their triple product is 0" },
        { prompt: "Find \\((\\vec{a} \\times \\vec{b}) \\cdot \\vec{b}\\).", answer: "0" },
      ],
      pyqExampleId: "a891a115-02ad-4886-9bc3-5fc67ad6d868",
      traps: [
        {
          title: "A vector as the answer",
          body: "The triple product is a number. For \\(\\hat{i} \\cdot (\\hat{j} \\times \\hat{k})\\) the answer is 1, not the printed option \\(\\hat{i}\\).",
        },
        {
          title: "Order and sign",
          body: "\\((\\hat{k} \\times \\hat{j}) \\cdot \\hat{i} = (-\\hat{i}) \\cdot \\hat{i} = -1\\). The vectors k, j, i run backwards round the circle, so the sign is minus.",
        },
        {
          title: "Rows in the wrong order",
          body: "In \\(\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})\\) the dotted vector goes in the top row. Swapping two rows flips the sign of the answer.",
        },
      ],
    },
  ],
};
