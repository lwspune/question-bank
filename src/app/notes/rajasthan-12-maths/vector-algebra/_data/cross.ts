import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_VA_CROSS_NOTE: SubtopicNote = {
  subtopicName: "Vector (Cross) Product",
  title: "Vector (Cross) Product",
  oneLineDefinition:
    "Crossing two vectors gives a third vector that stands square to both; a determinant produces it, and its size equals the area of the parallelogram the pair spans.",
  whyItMatters:
    "4 questions, one on each paper in the bank. The 2020 paper asked a cross product by determinant for 1 mark; 2023 asked the area of a triangle from its three vertices as a written OR; 2025 set an MCQ mixing dot and cross products of i, j and k; and 2026 asked the area of a parallelogram from two adjacent sides in Section B.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmva-ijkcycle",
      name: "Cross products of i, j and k",
      intuition:
        "Place i, j and k around a circle in that order. Crossing two of them while moving forward round the circle gives the third one; crossing them while moving backward gives minus the third one. Any vector crossed with itself gives the zero vector, since an arrow and itself enclose no area.",
      definition:
        "- \\(\\vec{a} \\times \\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}\\), where \\(\\hat{n}\\) is the unit vector at right angles to both, chosen by the right-hand rule. The result is a **vector**.\n" +
        "- Forward pairs: \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), \\(\\hat{k} \\times \\hat{i} = \\hat{j}\\).\n" +
        "- Backward pairs: \\(\\hat{j} \\times \\hat{i} = -\\hat{k}\\), \\(\\hat{k} \\times \\hat{j} = -\\hat{i}\\), \\(\\hat{i} \\times \\hat{k} = -\\hat{j}\\).\n" +
        "- Same vector: \\(\\hat{i} \\times \\hat{i} = \\hat{j} \\times \\hat{j} = \\hat{k} \\times \\hat{k} = \\vec{0}\\).\n" +
        "- \\(\\vec{b} \\times \\vec{a} = -(\\vec{a} \\times \\vec{b})\\), and numbers come out in front: \\((\\lambda\\vec{a}) \\times \\vec{b} = \\lambda(\\vec{a} \\times \\vec{b})\\).\n" +
        "- In a mixed term such as \\(\\hat{j} \\cdot (\\hat{i} \\times \\hat{k})\\), do the cross product in the bracket first, then the dot product, which gives a number.",
      formula: {
        label: "Cyclic order of i, j, k",
        latex: "\\hat{i} \\times \\hat{j} = \\hat{k},\\; \\hat{j} \\times \\hat{k} = \\hat{i},\\; \\hat{k} \\times \\hat{i} = \\hat{j}, \\quad \\hat{i} \\times \\hat{i} = \\vec{0}",
      },
      authoredExample: {
        prompt: "Simplify \\(3\\hat{k} \\times \\hat{j} + \\hat{i} \\times 2\\hat{k}\\).",
        steps: [
          "Take the numbers out: \\(3(\\hat{k} \\times \\hat{j}) + 2(\\hat{i} \\times \\hat{k})\\).",
          "Both pairs run backward: \\(\\hat{k} \\times \\hat{j} = -\\hat{i}\\) and \\(\\hat{i} \\times \\hat{k} = -\\hat{j}\\).",
          "So the sum is \\(-3\\hat{i} - 2\\hat{j}\\).",
        ],
        answer: "\\(-3\\hat{i} - 2\\hat{j}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\((\\hat{k} \\times \\hat{i}) \\times \\hat{k}\\).",
        steps: ["The bracket is \\(\\hat{j}\\), and \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\)."],
        answer: "\\(\\hat{i}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\hat{i} \\times \\hat{j} + \\hat{j} \\times \\hat{i}\\).", answer: "\\(\\vec{0}\\), since the two terms are \\(\\hat{k}\\) and \\(-\\hat{k}\\)" },
        { prompt: "Find \\(\\hat{i} \\times (\\hat{i} \\times \\hat{j})\\).", answer: "\\(-\\hat{j}\\), since the bracket is \\(\\hat{k}\\) and \\(\\hat{i} \\times \\hat{k} = -\\hat{j}\\)" },
      ],
      pyqExampleId: "d4dd1f41-c1d2-4ed1-afef-37a19ddc0e38",
      traps: [
        {
          title: "A backward pair read forward",
          body: "\\(\\hat{k} \\times \\hat{j}\\) and \\(\\hat{i} \\times \\hat{k}\\) run backward round the circle, so each carries a minus sign. Missing one minus in a three-term sum lands you on a wrong option.",
        },
        {
          title: "Taking i × i as 1",
          body: "\\(\\hat{i} \\times \\hat{i}\\) is the zero vector. The value 1 belongs to the dot product \\(\\hat{i} \\cdot \\hat{i}\\); mixing the two is the commonest slip in this chapter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-detopen",
      name: "Cross product by a determinant",
      intuition:
        "Write i, j and k along the top row and the components of the two vectors in the rows below. Opening the determinant along the top row hands you the three components of the cross product, and the answer always sits at right angles to both starting vectors.",
      definition:
        "- \\(\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix} = (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}\\).\n" +
        "- The j term has a minus sign outside its bracket.\n" +
        "- The first vector goes in the second row and the second vector in the third row.\n" +
        "- Check the answer: its dot product with each of \\(\\vec{a}\\) and \\(\\vec{b}\\) is 0.\n" +
        "- For non-zero vectors, \\(\\vec{a} \\times \\vec{b} = \\vec{0}\\) exactly when they are parallel.\n" +
        "- A unit vector perpendicular to both is \\(\\pm\\dfrac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}\\).",
      formula: {
        label: "Cross product in components",
        latex: "\\vec{a} \\times \\vec{b} = (a_2b_3 - a_3b_2)\\hat{i} - (a_1b_3 - a_3b_1)\\hat{j} + (a_1b_2 - a_2b_1)\\hat{k}",
      },
      authoredExample: {
        prompt: "Find \\(\\vec{a} \\times \\vec{b}\\) for \\(\\vec{a} = \\hat{i} + 3\\hat{j} - 2\\hat{k}\\) and \\(\\vec{b} = 2\\hat{i} - \\hat{j} + \\hat{k}\\).",
        steps: [
          "Rows \\((1, 3, -2)\\) and \\((2, -1, 1)\\).",
          "i term: \\((3)(1) - (-2)(-1) = 3 - 2 = 1\\).",
          "j term: \\(-[(1)(1) - (-2)(2)] = -(1 + 4) = -5\\).",
          "k term: \\((1)(-1) - (3)(2) = -1 - 6 = -7\\).",
          "Check: \\((1)(1) + (3)(-5) + (-2)(-7) = 0\\) and \\((2)(1) + (-1)(-5) + (1)(-7) = 0\\).",
        ],
        answer: "\\(\\hat{i} - 5\\hat{j} - 7\\hat{k}\\)",
      },
      selfCheckExample: {
        prompt: "Find a unit vector perpendicular to both \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{i} - \\hat{k}\\).",
        steps: ["Rows \\((1, 1, 0)\\) and \\((1, 0, -1)\\) give \\(-\\hat{i} + \\hat{j} - \\hat{k}\\), of length \\(\\sqrt{3}\\)."],
        answer: "\\(\\pm\\dfrac{1}{\\sqrt{3}}(-\\hat{i} + \\hat{j} - \\hat{k})\\)",
      },
      practiceSet: [
        { prompt: "Find \\((\\hat{i} - 2\\hat{j}) \\times (3\\hat{j} + \\hat{k})\\).", answer: "\\(-2\\hat{i} - \\hat{j} + 3\\hat{k}\\)" },
        { prompt: "Find \\(\\vec{a} \\times \\vec{b}\\) for \\(\\vec{a} = 2\\hat{i} + 4\\hat{j} - 6\\hat{k}\\) and \\(\\vec{b} = \\hat{i} + 2\\hat{j} - 3\\hat{k}\\).", answer: "\\(\\vec{0}\\), because \\(\\vec{a} = 2\\vec{b}\\) and the vectors are parallel" },
      ],
      pyqExampleId: "646b29df-fbf3-43ec-89e5-3a9d195eb417",
      traps: [
        {
          title: "Dropping the minus on j",
          body: "The middle component is \\(-(a_1b_3 - a_3b_1)\\). Opening it with a plus sign gives a vector that fails the perpendicular check, so always run the check before the last line.",
        },
        {
          title: "Leaving out a zero component",
          body: "Write \\(\\hat{i} - 2\\hat{j}\\) as the row \\((1, -2, 0)\\). Without the 0, the numbers slide into the wrong columns of the determinant.",
        },
        {
          title: "Swapping the rows",
          body: "\\(\\vec{b} \\times \\vec{a}\\) is the negative of \\(\\vec{a} \\times \\vec{b}\\). For an area the sign does not matter, but when the vector itself is asked, the first vector must be in the second row.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-areaform",
      name: "Area of a parallelogram and of a triangle",
      intuition:
        "Draw the parallelogram whose two sides are the vectors: its base times its height is exactly the size of their cross product. A diagonal cuts that parallelogram into two equal triangles, so a triangle with the same two sides has half the area.",
      definition:
        "- \\(|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta\\).\n" +
        "- **Parallelogram** with adjacent sides \\(\\vec{a}\\) and \\(\\vec{b}\\): area \\(= |\\vec{a} \\times \\vec{b}|\\).\n" +
        "- **Triangle** with adjacent sides \\(\\vec{a}\\) and \\(\\vec{b}\\): area \\(= \\dfrac{1}{2}|\\vec{a} \\times \\vec{b}|\\).\n" +
        "- Triangle given by vertices A, B, C: make two sides from one vertex, then area \\(= \\dfrac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|\\).\n" +
        "- End with the unit: square units.",
      formula: {
        label: "Areas from the cross product",
        latex: "\\text{parallelogram} = |\\vec{a} \\times \\vec{b}|, \\quad \\text{triangle} = \\tfrac{1}{2}|\\vec{a} \\times \\vec{b}|",
      },
      authoredExample: {
        prompt: "Find the area of the triangle with vertices \\(P(2, 1, 0)\\), \\(Q(3, 3, 1)\\) and \\(R(1, 2, 2)\\).",
        steps: [
          "Two sides from P: \\(\\overrightarrow{PQ} = \\hat{i} + 2\\hat{j} + \\hat{k}\\) and \\(\\overrightarrow{PR} = -\\hat{i} + \\hat{j} + 2\\hat{k}\\).",
          "i term: \\((2)(2) - (1)(1) = 3\\); j term: \\(-[(1)(2) - (1)(-1)] = -3\\); k term: \\((1)(1) - (2)(-1) = 3\\).",
          "\\(\\overrightarrow{PQ} \\times \\overrightarrow{PR} = 3\\hat{i} - 3\\hat{j} + 3\\hat{k}\\), of length \\(\\sqrt{27} = 3\\sqrt{3}\\).",
          "Area \\(= \\dfrac{1}{2} \\times 3\\sqrt{3}\\).",
        ],
        answer: "\\(\\dfrac{3\\sqrt{3}}{2}\\) square units",
      },
      selfCheckExample: {
        prompt: "Two adjacent sides of a parallelogram have lengths 5 and 2 and meet at an angle of \\(\\dfrac{\\pi}{6}\\). Find its area.",
        steps: ["Area \\(= 5 \\times 2 \\times \\sin\\dfrac{\\pi}{6} = 10 \\times \\dfrac{1}{2}\\)."],
        answer: "5 square units",
      },
      practiceSet: [
        { prompt: "Find the area of the triangle whose adjacent sides are \\(\\hat{i} + 2\\hat{j}\\) and \\(3\\hat{k}\\).", answer: "\\(\\dfrac{3\\sqrt{5}}{2}\\) square units, since the cross product is \\(6\\hat{i} - 3\\hat{j}\\)" },
        { prompt: "Find the area of the parallelogram with adjacent sides \\(\\hat{i} - \\hat{j}\\) and \\(\\hat{j} - \\hat{k}\\).", answer: "\\(\\sqrt{3}\\) square units, since the cross product is \\(\\hat{i} + \\hat{j} + \\hat{k}\\)" },
      ],
      pyqExampleId: "7e8c4709-179b-458c-b895-859f1ca8dec5",
      traps: [
        {
          title: "Halving the parallelogram",
          body: "Only the triangle takes the factor \\(\\dfrac{1}{2}\\). Read whether the question names a parallelogram or a triangle before you write the last line.",
        },
        {
          title: "Crossing the corner points",
          body: "For a triangle given by vertices, the position vectors of the corners are not its sides. Form two sides from the same vertex, end minus start, and only then take the cross product.",
        },
        {
          title: "No unit at the end",
          body: "An area is a number of square units. Write the unit after the last line; a bare \\(\\sqrt{27}\\) or \\(3\\sqrt{3}\\) does not say what was measured.",
        },
      ],
    },
  ],
};
