import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_VA_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Vector (Cross) Product",
  title: "Vector (Cross) Product",
  oneLineDefinition:
    "The cross product of two vectors is a vector perpendicular to both, worked out as a determinant, and its length is the area of the parallelogram the two vectors span.",
  whyItMatters:
    "4 questions, every one an area found with a determinant. A triangle from its three vertices was the 3-mark answer in 2024 and in 2026 Exam 1, a triangle from the position vectors of its vertices was the 3-mark answer in 2025, and a parallelogram from two adjacent sides was a 2-mark answer in 2026 Exam 2.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamva-det",
      name: "Cross product by a determinant, and the parallelogram",
      intuition:
        "Two arrows from one corner span a parallelogram. The cross product is an arrow standing straight up from that parallelogram, and its length is exactly the parallelogram's area. The determinant is just a tidy way to get its three components.",
      definition:
        "- \\(\\vec{a} \\times \\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}\\), where \\(\\hat{n}\\) is the unit vector perpendicular to both, so that \\(\\vec{a}\\), \\(\\vec{b}\\), \\(\\hat{n}\\) form a right-handed system.\n" +
        "- \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), \\(\\hat{k} \\times \\hat{i} = \\hat{j}\\); reversing the order gives the negative, and \\(\\hat{i} \\times \\hat{i} = \\hat{j} \\times \\hat{j} = \\hat{k} \\times \\hat{k} = \\vec{0}\\).\n" +
        "- \\(\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix} = (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}\\).\n" +
        "- \\(\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})\\), and for non-zero vectors \\(\\vec{a} \\times \\vec{b} = \\vec{0}\\) exactly when they are parallel.\n" +
        "- **Area of a parallelogram** with adjacent sides \\(\\vec{a}\\) and \\(\\vec{b}\\) is \\(|\\vec{a} \\times \\vec{b}|\\). Write square units at the end.\n" +
        "- Check your vector: its dot product with each of \\(\\vec{a}\\) and \\(\\vec{b}\\) is 0.",
      formula: {
        label: "Cross product in components",
        latex: "\\vec{a} \\times \\vec{b} = (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}",
      },
      authoredExample: {
        prompt: "Find the area of the parallelogram whose adjacent sides are \\(\\vec{a} = 2\\hat{i} - \\hat{j} + 3\\hat{k}\\) and \\(\\vec{b} = \\hat{i} + 2\\hat{j} - \\hat{k}\\).",
        steps: [
          "Area \\(= |\\vec{a} \\times \\vec{b}|\\). Rows \\((2, -1, 3)\\) and \\((1, 2, -1)\\).",
          "\\(\\hat{i}\\): \\((-1)(-1) - (3)(2) = 1 - 6 = -5\\).",
          "\\(\\hat{j}\\): \\(-[(2)(-1) - (3)(1)] = -(-5) = 5\\).",
          "\\(\\hat{k}\\): \\((2)(2) - (-1)(1) = 4 + 1 = 5\\).",
          "\\(\\vec{a} \\times \\vec{b} = -5\\hat{i} + 5\\hat{j} + 5\\hat{k}\\), and \\(|\\vec{a} \\times \\vec{b}| = \\sqrt{25 + 25 + 25} = 5\\sqrt{3}\\).",
        ],
        answer: "\\(5\\sqrt{3}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find \\((\\hat{i} + \\hat{j}) \\times (\\hat{j} - 2\\hat{k})\\).",
        steps: ["Rows \\((1, 1, 0)\\) and \\((0, 1, -2)\\): \\(\\hat{i}\\) gives \\(-2 - 0\\), \\(\\hat{j}\\) gives \\(-(-2 - 0)\\), \\(\\hat{k}\\) gives \\(1 - 0\\)."],
        answer: "\\(-2\\hat{i} + 2\\hat{j} + \\hat{k}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(|\\vec{a} \\times \\vec{b}|\\) if \\(|\\vec{a}| = 4\\), \\(|\\vec{b}| = 5\\) and the angle between them is \\(\\dfrac{\\pi}{6}\\).", answer: "10" },
        { prompt: "Find the area of the parallelogram with adjacent sides \\(3\\hat{i}\\) and \\(2\\hat{j} + 2\\hat{k}\\).", answer: "\\(6\\sqrt{2}\\) square units, since the cross product is \\(-6\\hat{j} + 6\\hat{k}\\)" },
      ],
      pyqExampleId: "1dda0a91-2d64-43fd-b463-aee93626722b",
      traps: [
        {
          title: "Forgetting the minus on j",
          body: "The middle term of the expansion is \\(-(a_1b_3 - a_3b_1)\\hat{j}\\). Expanding it with a plus sign flips the \\(\\hat{j}\\) component, and the check (dot product 0 with each side) then fails.",
        },
        {
          title: "i × i taken as 1",
          body: "\\(\\hat{i} \\times \\hat{i} = \\vec{0}\\). The value 1 belongs to the dot product \\(\\hat{i} \\cdot \\hat{i}\\). Mixing the two tables is a common one-mark loss.",
        },
        {
          title: "Halving a parallelogram",
          body: "Only a triangle takes the \\(\\dfrac{1}{2}\\). The area of a parallelogram is the whole of \\(|\\vec{a} \\times \\vec{b}|\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamva-triarea",
      name: "Area of a triangle from its vertices",
      intuition:
        "A triangle is half of the parallelogram on two of its sides. So build two sides from one vertex, cross them, take the length and halve it.",
      definition:
        "- Area of the triangle with adjacent sides \\(\\vec{a}\\) and \\(\\vec{b}\\) is \\(\\dfrac{1}{2}|\\vec{a} \\times \\vec{b}|\\).\n" +
        "- For vertices A, B, C: make the sides \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\) (end minus start), then area \\(= \\dfrac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|\\).\n" +
        "- Vertices given as position vectors are handled the same way: subtract to get the sides first.\n" +
        "- A board answer shows four lines: the two sides, the determinant, its length, and half of it with square units.\n" +
        "- If the cross product is \\(\\vec{0}\\), the area is 0 and the three points are collinear.",
      formula: {
        label: "Area of a triangle",
        latex: "\\text{Area} = \\tfrac{1}{2}\\,|\\overrightarrow{AB} \\times \\overrightarrow{AC}|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\(P(2, 0, 1)\\), \\(Q(4, 1, 1)\\) and \\(R(3, 3, 3)\\).",
        steps: [
          "\\(\\overrightarrow{PQ} = 2\\hat{i} + \\hat{j} + 0\\hat{k}\\), \\(\\overrightarrow{PR} = \\hat{i} + 3\\hat{j} + 2\\hat{k}\\).",
          "\\(\\overrightarrow{PQ} \\times \\overrightarrow{PR} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & 1 & 0 \\\\ 1 & 3 & 2 \\end{vmatrix} = (2 - 0)\\hat{i} - (4 - 0)\\hat{j} + (6 - 1)\\hat{k} = 2\\hat{i} - 4\\hat{j} + 5\\hat{k}\\).",
          "\\(|\\overrightarrow{PQ} \\times \\overrightarrow{PR}| = \\sqrt{4 + 16 + 25} = \\sqrt{45} = 3\\sqrt{5}\\).",
          "Area \\(= \\dfrac{1}{2} \\times 3\\sqrt{5}\\).",
        ],
        answer: "\\(\\dfrac{3\\sqrt{5}}{2}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find the area of the triangle with vertices \\(A(0, 1, -1)\\), \\(B(2, 2, 1)\\) and \\(C(4, 3, 3)\\), and say what the answer tells you.",
        steps: ["\\(\\overrightarrow{AB} = 2\\hat{i} + \\hat{j} + 2\\hat{k}\\) and \\(\\overrightarrow{AC} = 4\\hat{i} + 2\\hat{j} + 4\\hat{k} = 2\\overrightarrow{AB}\\), so the cross product is \\(\\vec{0}\\)."],
        answer: "Area 0: the three points are collinear",
      },
      practiceSet: [
        { prompt: "Find the area of the triangle whose adjacent sides are \\(2\\hat{i} + \\hat{j}\\) and \\(\\hat{j} + 3\\hat{k}\\).", answer: "\\(\\dfrac{7}{2}\\) square units, since the cross product is \\(3\\hat{i} - 6\\hat{j} + 2\\hat{k}\\) of length 7" },
        { prompt: "Find the area of the triangle whose vertices have position vectors \\(\\hat{i}\\), \\(\\hat{j}\\) and \\(\\hat{k}\\).", answer: "\\(\\dfrac{\\sqrt{3}}{2}\\) square units" },
      ],
      pyqExampleId: "37f4861c-6a8b-4a46-9965-f93d914c6fd4",
      traps: [
        {
          title: "Crossing the vertices themselves",
          body: "The position vectors of A, B and C are not sides. Cross \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\), found by subtracting, never \\(\\vec{A} \\times \\vec{B}\\).",
        },
        {
          title: "Dropping the half",
          body: "\\(|\\overrightarrow{AB} \\times \\overrightarrow{AC}|\\) is the parallelogram. The triangle is half of it; the last line must show the \\(\\dfrac{1}{2}\\).",
        },
        {
          title: "A missing zero in a row",
          body: "A side like \\(2\\hat{i} + 3\\hat{k}\\) is the row \\(2, 0, 3\\). Leaving out the 0 slides the 3 into the \\(\\hat{j}\\) column and every term after it goes wrong.",
        },
      ],
    },
  ],
};
