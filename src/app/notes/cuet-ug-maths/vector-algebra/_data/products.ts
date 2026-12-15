import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_VA_PRODUCTS_NOTE: SubtopicNote = {
  subtopicName: "Vectors: Addition, Dot and Cross Products",
  title: "Vectors: Addition, Dot and Cross Products",
  oneLineDefinition:
    "Adding vectors and testing points for collinearity, the dot product for angles and perpendicular vectors, and the cross product for a vector perpendicular to two others.",
  whyItMatters:
    "This page has 13 questions, every year, 9 of them MODERATE. Two are on adding vectors in a triangle and on collinear points. Four use the dot product for an angle, a length or a perpendicular pair. Seven use the cross product: three for a vector perpendicular to two others, four on the products of i, j and k and identities linking the two products.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmva-basics",
      name: "Adding vectors and collinear points",
      intuition:
        "A vector from A to B is the change in position from A to B, so it is the position vector of B minus that of A. Going from A to B and then on to C is the same as going straight from A to C: that is the triangle law, and going all the way round a triangle gives the zero vector. Three points lie on one line exactly when the vector from the first to the second is a multiple of the vector from the second to the third.",
      definition:
        "- \\(\\overrightarrow{AB} = \\vec{b} - \\vec{a}\\), where \\(\\vec{a}\\) and \\(\\vec{b}\\) are the position vectors of A and B.\n" +
        "- **Triangle law:** \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\), and so \\(\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}\\). Reversing a vector changes its sign: \\(\\overrightarrow{BA} = -\\overrightarrow{AB}\\).\n" +
        "- **Collinear points:** \\(\\overrightarrow{AB} = k\\,\\overrightarrow{BC}\\) for some number k; in components, the ratios of matching components are equal.\n" +
        "- **Parallel vectors:** proportional components.\n" +
        "- **Magnitude:** \\(|x\\hat{i} + y\\hat{j} + z\\hat{k}| = \\sqrt{x^2 + y^2 + z^2}\\); the midpoint of AB has position vector \\(\\dfrac{\\vec{a} + \\vec{b}}{2}\\).",
      formula: {
        label: "Vector between two points and the triangle law",
        latex: "\\overrightarrow{AB} = \\vec{b} - \\vec{a}, \\qquad \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}",
      },
      authoredExample: {
        prompt: "The points with position vectors \\(\\hat{i} + 2\\hat{j}\\), \\(3\\hat{i} + 6\\hat{j}\\) and \\(5\\hat{i} + k\\hat{j}\\) are collinear. Find k.",
        steps: [
          "\\(\\overrightarrow{AB} = 2\\hat{i} + 4\\hat{j}\\), \\(\\overrightarrow{BC} = 2\\hat{i} + (k - 6)\\hat{j}\\).",
          "Proportional: \\(\\dfrac{2}{2} = \\dfrac{4}{k - 6}\\), so k − 6 = 4.",
        ],
        answer: "k = 10",
      },
      selfCheckExample: {
        prompt: "Are \\(2\\hat{i} - 3\\hat{j} + \\hat{k}\\) and \\(-4\\hat{i} + 6\\hat{j} - 2\\hat{k}\\) parallel?",
        steps: [
          "The second is −2 times the first.",
        ],
        answer: "Yes (opposite directions)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\overrightarrow{AB} + \\overrightarrow{BC} - \\overrightarrow{AC}\\).", answer: "\\(\\vec{0}\\)" },
        { prompt: "Find \\(|2\\hat{i} - \\hat{j} + 2\\hat{k}|\\).", answer: "3" },
        { prompt: "Position vector of the midpoint of A(\\(\\hat{i} + 3\\hat{j}\\)) and B(\\(5\\hat{i} - \\hat{j}\\)).", answer: "\\(3\\hat{i} + \\hat{j}\\)" },
      ],
      pyqExampleId: "9be27bc3-4979-42ee-8ca0-34a521b8cd4c",
      traps: [
        {
          title: "End minus start",
          body: "The vector from A to B is B's position vector minus A's. Subtracting the other way gives the reverse vector, which flips every sign.",
        },
        {
          title: "Round the triangle, or across it",
          body: "AB + BC + CA is the zero vector because it returns to A. AB + BC − CA is twice AC, not zero: subtracting CA adds AC.",
        },
        {
          title: "Ratios must match in every component",
          body: "Two vectors are parallel only if all the component ratios are equal. One matching pair is not enough.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmva-dot",
      name: "The dot product",
      intuition:
        "The dot product of two vectors is a number: the product of their lengths and the cosine of the angle between them. It is zero exactly when the vectors are perpendicular, and the dot product of a vector with itself is its length squared. Squaring a sum of vectors this way turns lengths into angles, which answers most dot product questions.",
      definition:
        "- \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1 b_1 + a_2 b_2 + a_3 b_3\\).\n" +
        "- Perpendicular: \\(\\vec{a} \\cdot \\vec{b} = 0\\). Also \\(\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2\\).\n" +
        "- \\(|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\,\\vec{a} \\cdot \\vec{b}\\), and \\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2\\).\n" +
        "- If three vectors add to zero, move one to the other side and square: that gives the dot product of the other two.\n" +
        "- \\(\\hat{i} \\cdot \\hat{i} = 1\\), \\(\\hat{i} \\cdot \\hat{j} = 0\\), and so on for j and k.",
      formula: {
        label: "Dot product",
        latex: "\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta, \\qquad |\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2\\,\\vec{a} \\cdot \\vec{b}",
      },
      authoredExample: {
        prompt: "If \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 3\\) and \\(|\\vec{a} + \\vec{b}| = \\sqrt{7}\\), find the angle between \\(\\vec{a}\\) and \\(\\vec{b}\\).",
        steps: [
          "Square: \\(7 = 4 + 9 + 2\\,\\vec{a} \\cdot \\vec{b}\\), so \\(\\vec{a} \\cdot \\vec{b} = -3\\).",
          "\\(\\cos\\theta = \\dfrac{-3}{2 \\times 3} = -\\dfrac{1}{2}\\).",
        ],
        answer: "\\(\\dfrac{2\\pi}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{i} - \\hat{j}\\).",
        steps: [
          "The dot product is 1 − 1 = 0.",
        ],
        answer: "90°",
      },
      practiceSet: [
        { prompt: "If \\(|\\vec{a}| = 5\\) and \\(|\\vec{b}| = 4\\), find \\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b})\\).", answer: "9" },
        { prompt: "For which λ is \\(2\\hat{i} + \\hat{j} + \\lambda\\hat{k}\\) perpendicular to \\(\\hat{i} + \\hat{j} + \\hat{k}\\)?", answer: "λ = −3" },
        { prompt: "Two unit vectors have a sum of length 1. Find the angle between them.", answer: "\\(\\dfrac{2\\pi}{3}\\)" },
      ],
      pyqExampleId: "f0380dc0-b46b-4dd1-aa2a-7854ac79f349",
      traps: [
        {
          title: "A dot product is a number",
          body: "a · b is a scalar, so it can be negative. A negative dot product means an angle between 90° and 180°, not a mistake.",
        },
        {
          title: "Equal lengths, not perpendicular",
          body: "(a + b) · (a − b) is |a|² − |b|². It is 0 exactly when a and b have equal lengths, whatever the angle between them.",
        },
        {
          title: "Square lengths, not vectors",
          body: "|a + b| is not |a| + |b|. Square the length with the dot product: the cross term 2a · b carries the angle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmva-perpendicular",
      name: "A vector perpendicular to two others",
      intuition:
        "The cross product of two vectors is a vector perpendicular to both of them. So any vector perpendicular to two given vectors is a multiple of their cross product. Divide by its length for a unit vector, or fix the multiple from an extra condition such as a given dot product with a third vector.",
      definition:
        "- \\(\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}\\), perpendicular to both \\(\\vec{a}\\) and \\(\\vec{b}\\).\n" +
        "- Unit vectors perpendicular to both: \\(\\pm\\dfrac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}\\).\n" +
        "- Every vector perpendicular to both is \\(t(\\vec{a} \\times \\vec{b})\\); a condition such as \\(\\vec{c} \\cdot \\vec{d} = k\\) fixes t.\n" +
        "- \\(\\vec{a} \\times \\vec{b}\\) perpendicular to a third vector \\(\\vec{c}\\) means \\((\\vec{a} \\times \\vec{b}) \\cdot \\vec{c} = 0\\).",
      formula: {
        label: "Unit vector perpendicular to two vectors",
        latex: "\\hat{n} = \\pm\\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find a unit vector perpendicular to \\(\\hat{i} + 2\\hat{j}\\) and \\(\\hat{j} + 3\\hat{k}\\).",
        steps: [
          "Cross product: \\(\\hat{i}(6 - 0) - \\hat{j}(3 - 0) + \\hat{k}(1 - 0) = 6\\hat{i} - 3\\hat{j} + \\hat{k}\\).",
          "Its length is \\(\\sqrt{36 + 9 + 1} = \\sqrt{46}\\).",
        ],
        answer: "\\(\\pm\\dfrac{1}{\\sqrt{46}}(6\\hat{i} - 3\\hat{j} + \\hat{k})\\)",
      },
      selfCheckExample: {
        prompt: "Find a vector perpendicular to both \\(\\hat{i} + \\hat{k}\\) and \\(\\hat{j}\\).",
        steps: [
          "\\((\\hat{i} + \\hat{k}) \\times \\hat{j} = \\hat{i} \\times \\hat{j} + \\hat{k} \\times \\hat{j} = \\hat{k} - \\hat{i}\\).",
        ],
        answer: "\\(-\\hat{i} + \\hat{k}\\), or any multiple of it",
      },
      practiceSet: [
        { prompt: "Find \\((2\\hat{i} + \\hat{j}) \\times (\\hat{i} + \\hat{j})\\).", answer: "\\(\\hat{k}\\)" },
        { prompt: "Is \\(\\hat{i} - \\hat{j}\\) perpendicular to \\((\\hat{i} + \\hat{j}) \\times \\hat{k}\\)?", answer: "No: the cross product is \\(\\hat{i} - \\hat{j}\\) itself" },
        { prompt: "Length of \\((\\hat{i} + \\hat{j}) \\times (\\hat{j} + \\hat{k})\\).", answer: "\\(\\sqrt{3}\\)" },
      ],
      pyqExampleId: "9b34f396-82c6-4bd4-b89a-333e5bb531d9",
      traps: [
        {
          title: "The middle term is subtracted",
          body: "Expanding the determinant, the j part carries a minus sign: −(a₁b₃ − a₃b₁). Forgetting it gives a vector that is not perpendicular.",
        },
        {
          title: "Check by dotting",
          body: "A vector perpendicular to both must give dot product 0 with each. Test an option against one of the two vectors before trusting it.",
        },
        {
          title: "Unit means divide by the length",
          body: "The cross product itself is perpendicular but rarely of length 1. Divide by its length for a unit vector.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmva-cross",
      name: "Cross products of i, j, k and the identities",
      intuition:
        "The cross product's length is the product of the lengths and the sine of the angle, while the dot product uses the cosine. Since sine squared plus cosine squared is 1, the squares of the two products add up to the product of the squared lengths. For the unit vectors i, j, k, going round the cycle i, j, k gives the third one, and going backwards gives it with a minus sign.",
      definition:
        "- \\(|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta\\), the area of the parallelogram on \\(\\vec{a}\\) and \\(\\vec{b}\\).\n" +
        "- \\(|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2\\).\n" +
        "- \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\), \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), \\(\\hat{k} \\times \\hat{i} = \\hat{j}\\); the reverse order gives the negative. \\(\\hat{i} \\times \\hat{i} = \\vec{0}\\).\n" +
        "- \\(\\vec{b} \\times \\vec{a} = -\\vec{a} \\times \\vec{b}\\), and \\(\\vec{a} \\times \\vec{b} = \\vec{0}\\) exactly when the vectors are parallel.",
      formula: {
        label: "Length of a cross product",
        latex: "|\\vec{a} \\times \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\theta, \\qquad |\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2",
      },
      authoredExample: {
        prompt: "If \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 5\\) and \\(\\vec{a} \\cdot \\vec{b} = 8\\), find \\(|\\vec{a} \\times \\vec{b}|\\).",
        steps: [
          "\\(|\\vec{a} \\times \\vec{b}|^2 = 4 \\times 25 - 64 = 36\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Find the area of the parallelogram with sides \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{j} + \\hat{k}\\).",
        steps: [
          "\\((\\hat{i} + \\hat{j}) \\times (\\hat{j} + \\hat{k}) = \\hat{i} - \\hat{j} + \\hat{k}\\).",
        ],
        answer: "\\(\\sqrt{3}\\) square units",
      },
      practiceSet: [
        { prompt: "Find \\(\\hat{j} \\times \\hat{i}\\).", answer: "\\(-\\hat{k}\\)" },
        { prompt: "Find \\(\\hat{i} \\cdot (\\hat{j} \\times \\hat{k})\\).", answer: "1" },
        { prompt: "If \\(\\vec{a} \\times \\vec{b} = \\vec{0}\\) and neither is zero, how are they placed?", answer: "Parallel" },
      ],
      pyqExampleId: "488b0684-3f3d-42af-b36c-1a6187984970",
      traps: [
        {
          title: "Order matters",
          body: "i × j is k but j × i is −k. Follow the cycle i, j, k: forwards gives a plus sign, backwards a minus.",
        },
        {
          title: "Vector, not number",
          body: "a × b is a vector and a · b a number. An equation mixing them, such as a × b = 0 written with a plain zero, is reading the wrong product.",
        },
        {
          title: "Sine for cross, cosine for dot",
          body: "The cross product's length uses sin θ and the dot product uses cos θ. Swapping them gives the right size only at 45°.",
        },
      ],
    },
  ],
};
