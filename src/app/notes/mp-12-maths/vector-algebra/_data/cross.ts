import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_VA_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Vector (Cross) Product",
  title: "Vector (Cross) Product",
  oneLineDefinition:
    "The cross product of two vectors is a vector at right angles to both, worked out as a determinant, and its length is the area of the parallelogram the two vectors make.",
  whyItMatters:
    "7 questions: one in 2023, two in 2024, one in 2025 and three in 2026. Four are 2-mark answers and three are one-mark parts. The one-mark parts mix cross and dot products of i, j and k: the sum i·(j × k) + j·(i × k) + k·(i × j) = 1 came in 2024 as a one-line answer and again in 2026 as an MCQ, and 2025 asked (i × j)·k + (j × k)·i = 2. The 2-mark answers are a determinant: an area in 2023 (parallelogram) and 2026 (triangle), (a + b) × (a − b) in 2024, and |a × b| in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmva-ijkcross",
      name: "Cross products of i, j and k",
      intuition:
        "Write i, j, k in a circle. Crossing two of them in the forward order (i then j, j then k, k then i) gives the third with a plus sign; the backward order gives it with a minus sign. A vector crossed with itself gives the zero vector, because there is no area between an arrow and itself.",
      definition:
        "- \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), \\(\\hat{k} \\times \\hat{i} = \\hat{j}\\).\n" +
        "- \\(\\hat{j} \\times \\hat{i} = -\\hat{k}\\), \\(\\hat{k} \\times \\hat{j} = -\\hat{i}\\), \\(\\hat{i} \\times \\hat{k} = -\\hat{j}\\).\n" +
        "- \\(\\hat{i} \\times \\hat{i} = \\hat{j} \\times \\hat{j} = \\hat{k} \\times \\hat{k} = \\vec{0}\\).\n" +
        "- **Order matters**: \\(\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})\\). Scalars come out: \\((\\lambda\\vec{a}) \\times \\vec{b} = \\lambda(\\vec{a} \\times \\vec{b})\\).\n" +
        "- For a mixed line like \\(\\hat{k} \\cdot (\\hat{i} \\times \\hat{j})\\), work the cross product in the bracket first, then the dot product. The answer is a number. The present NCERT book has no separate topic for such products, so this two-step reading is all you need.",
      formula: {
        label: "Cyclic order",
        latex: "\\hat{i} \\times \\hat{j} = \\hat{k},\\; \\hat{j} \\times \\hat{k} = \\hat{i},\\; \\hat{k} \\times \\hat{i} = \\hat{j}, \\quad \\hat{i} \\times \\hat{i} = \\vec{0}",
      },
      authoredExample: {
        prompt: "Simplify \\(2\\hat{i} \\times 3\\hat{j} + \\hat{k} \\times \\hat{i}\\).",
        steps: [
          "Take the scalars out: \\(2\\hat{i} \\times 3\\hat{j} = 6(\\hat{i} \\times \\hat{j}) = 6\\hat{k}\\).",
          "\\(\\hat{k} \\times \\hat{i} = \\hat{j}\\) (forward order).",
        ],
        answer: "\\(\\hat{j} + 6\\hat{k}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\hat{j} \\times (\\hat{i} + \\hat{k})\\).",
        steps: ["\\(\\hat{j} \\times \\hat{i} = -\\hat{k}\\) and \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\)."],
        answer: "\\(\\hat{i} - \\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\hat{k} \\times \\hat{j}\\).", answer: "\\(-\\hat{i}\\)" },
        { prompt: "Find \\(\\hat{i} \\times (\\hat{j} \\times \\hat{k})\\).", answer: "\\(\\vec{0}\\), since \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\) and \\(\\hat{i} \\times \\hat{i} = \\vec{0}\\)" },
        { prompt: "Find \\((\\hat{j} \\times \\hat{k}) \\cdot \\hat{j}\\).", answer: "0, since \\(\\hat{i} \\cdot \\hat{j} = 0\\)" },
      ],
      pyqExampleId: "c7106f81-ce2c-4230-b7c7-4d1c5c3bb11c",
      traps: [
        {
          title: "The backward pair",
          body: "\\(\\hat{i} \\times \\hat{k}\\) runs backward round the circle, so it is \\(-\\hat{j}\\), not \\(\\hat{j}\\). One lost minus sign in a three-term sum moves the answer to a wrong option.",
        },
        {
          title: "i × i is not 1",
          body: "\\(\\hat{i} \\times \\hat{i} = \\vec{0}\\), the zero vector. The value 1 belongs to the dot product \\(\\hat{i} \\cdot \\hat{i}\\).",
        },
        {
          title: "A vector where a number is wanted",
          body: "In \\(\\hat{j} \\cdot (\\hat{k} \\times \\hat{i})\\) the bracket is the vector \\(\\hat{j}\\), but the dot then makes it the number 1. Writing \\(\\hat{j}\\) as the final answer is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmva-crossdet",
      name: "Cross product by a determinant",
      intuition:
        "Put i, j, k on the top row and the two vectors' components on the rows below, then open the determinant along the top row. The answer is a vector, and it is at right angles to both of the vectors you started with.",
      definition:
        "- \\(\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix} = (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}\\).\n" +
        "- The j term carries a minus sign in front of its bracket.\n" +
        "- \\(|\\vec{a} \\times \\vec{b}|\\) is the length of that vector: square, add, root.\n" +
        "- Check your vector: its dot product with each of \\(\\vec{a}\\) and \\(\\vec{b}\\) must be 0.\n" +
        "- \\(\\vec{a} \\times \\vec{b} = \\vec{0}\\) for non-zero vectors exactly when they are parallel (collinear).\n" +
        "- \\((\\vec{a} + \\vec{b}) \\times (\\vec{a} - \\vec{b}) = \\vec{a} \\times \\vec{a} - \\vec{a} \\times \\vec{b} + \\vec{b} \\times \\vec{a} - \\vec{b} \\times \\vec{b} = -2(\\vec{a} \\times \\vec{b})\\).",
      formula: {
        label: "Cross product in components",
        latex: "\\vec{a} \\times \\vec{b} = (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}",
      },
      authoredExample: {
        prompt: "If \\(\\vec{a} = \\hat{i} + 2\\hat{j} - \\hat{k}\\) and \\(\\vec{b} = 2\\hat{i} + \\hat{j} + \\hat{k}\\), find \\((\\vec{a} + \\vec{b}) \\times (\\vec{a} - \\vec{b})\\).",
        steps: [
          "\\(\\vec{a} + \\vec{b} = 3\\hat{i} + 3\\hat{j}\\) and \\(\\vec{a} - \\vec{b} = -\\hat{i} + \\hat{j} - 2\\hat{k}\\).",
          "Rows \\((3, 3, 0)\\) and \\((-1, 1, -2)\\).",
          "i term: \\((3)(-2) - (0)(1) = -6\\).",
          "j term: \\(-[(3)(-2) - (0)(-1)] = -(-6) = 6\\).",
          "k term: \\((3)(1) - (3)(-1) = 6\\).",
          "Check with the shortcut: \\(\\vec{a} \\times \\vec{b} = 3\\hat{i} - 3\\hat{j} - 3\\hat{k}\\), and \\(-2(\\vec{a} \\times \\vec{b})\\) gives the same vector.",
        ],
        answer: "\\(-6\\hat{i} + 6\\hat{j} + 6\\hat{k}\\)",
      },
      selfCheckExample: {
        prompt: "Find a vector perpendicular to both \\(\\hat{i} - \\hat{j}\\) and \\(\\hat{j} + \\hat{k}\\).",
        steps: ["Rows \\((1, -1, 0)\\) and \\((0, 1, 1)\\); expand along i, j, k."],
        answer: "\\(-\\hat{i} - \\hat{j} + \\hat{k}\\) (or any multiple of it)",
      },
      practiceSet: [
        { prompt: "Find a unit vector perpendicular to both \\(2\\hat{i} + \\hat{j}\\) and \\(\\hat{j} - \\hat{k}\\).", answer: "\\(\\pm\\dfrac{1}{3}(-\\hat{i} + 2\\hat{j} + 2\\hat{k})\\)" },
        { prompt: "\\(\\vec{a}\\) and \\(\\vec{b}\\) are non-zero and \\(\\vec{a} \\times \\vec{b} = \\vec{0}\\). What can you say about them?", answer: "They are parallel (collinear)" },
      ],
      pyqExampleId: "c70896ce-9f7c-4c35-b929-6f367c1bdb12",
      traps: [
        {
          title: "Forgetting the minus on j",
          body: "The middle term is \\(-(a_1b_3 - a_3b_1)\\hat{j}\\). Expanding it with a plus sign flips the j component and the check (dot product 0 with each vector) fails.",
        },
        {
          title: "A missing component",
          body: "Write \\(3\\hat{i} + 3\\hat{j}\\) as the row \\(3, 3, 0\\). Leaving out the 0 pushes the numbers into the wrong columns.",
        },
        {
          title: "Rows in the wrong order",
          body: "\\(\\vec{b} \\times \\vec{a}\\) is the negative of \\(\\vec{a} \\times \\vec{b}\\). The first vector goes in the second row. For a length the sign does not matter, but for the vector it does.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmva-area",
      name: "Area of a parallelogram and a triangle",
      intuition:
        "The length of the cross product is base times height for the parallelogram whose two sides are the vectors. A triangle with the same two sides is half of that parallelogram.",
      definition:
        "- \\(|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta\\).\n" +
        "- Area of the parallelogram with adjacent sides \\(\\vec{a}\\) and \\(\\vec{b}\\) is \\(|\\vec{a} \\times \\vec{b}|\\).\n" +
        "- Area of the triangle with adjacent sides \\(\\vec{a}\\) and \\(\\vec{b}\\) is \\(\\dfrac{1}{2}|\\vec{a} \\times \\vec{b}|\\).\n" +
        "- If the triangle is given by its vertices A, B, C, first make two sides: area \\(= \\dfrac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|\\).\n" +
        "- Write the unit, square units, at the end.",
      formula: {
        label: "Areas",
        latex: "\\text{parallelogram} = |\\vec{a} \\times \\vec{b}|, \\quad \\text{triangle} = \\tfrac{1}{2}|\\vec{a} \\times \\vec{b}|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\(A(1, 2, 0)\\), \\(B(3, 1, 2)\\) and \\(C(2, 0, 1)\\).",
        steps: [
          "Sides from A: \\(\\overrightarrow{AB} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\) and \\(\\overrightarrow{AC} = \\hat{i} - 2\\hat{j} + \\hat{k}\\).",
          "\\(\\overrightarrow{AB} \\times \\overrightarrow{AC} = [(-1)(1) - (2)(-2)]\\hat{i} - [(2)(1) - (2)(1)]\\hat{j} + [(2)(-2) - (-1)(1)]\\hat{k} = 3\\hat{i} + 0\\hat{j} - 3\\hat{k}\\).",
          "\\(|\\overrightarrow{AB} \\times \\overrightarrow{AC}| = \\sqrt{9 + 0 + 9} = 3\\sqrt{2}\\).",
          "Area \\(= \\dfrac{1}{2} \\times 3\\sqrt{2}\\).",
        ],
        answer: "\\(\\dfrac{3\\sqrt{2}}{2}\\) square units",
      },
      selfCheckExample: {
        prompt: "Two adjacent sides of a parallelogram have lengths 3 and 4 and meet at \\(30^\\circ\\). Find its area.",
        steps: ["Area \\(= 3 \\times 4 \\times \\sin 30^\\circ = 12 \\times \\dfrac{1}{2}\\)."],
        answer: "6 square units",
      },
      practiceSet: [
        { prompt: "Find the sine of the angle between \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{j} + \\hat{k}\\).", answer: "\\(\\dfrac{\\sqrt{3}}{2}\\)" },
        { prompt: "Find the area of the parallelogram whose adjacent sides are \\(2\\hat{i}\\) and \\(3\\hat{j} + \\hat{k}\\).", answer: "\\(2\\sqrt{10}\\) square units" },
      ],
      pyqExampleId: "9a60b926-c777-47ca-9202-aa4ee3d29079",
      traps: [
        {
          title: "Halving a parallelogram",
          body: "Only the triangle takes the \\(\\dfrac{1}{2}\\). The parallelogram's area is the whole \\(|\\vec{a} \\times \\vec{b}|\\). Read which figure the question names before you write the last line.",
        },
        {
          title: "Crossing the vertices themselves",
          body: "For vertices A, B, C, the position vectors of the points are not sides. Make \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\) first, end minus start, then cross them.",
        },
        {
          title: "The sine from a dot product",
          body: "\\(\\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\) is the cosine. The sine needs \\(|\\vec{a} \\times \\vec{b}|\\) on top.",
        },
      ],
    },
  ],
};
