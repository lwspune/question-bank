import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_VA_DOT_NOTE: SubtopicNote = {
  subtopicName: "Scalar (Dot) Product and Projection",
  title: "Scalar (Dot) Product and Projection",
  oneLineDefinition:
    "The dot product of two vectors is a number: multiply matching components and add, or multiply the lengths by the cosine of the angle between them.",
  whyItMatters:
    "27 questions, the most in this chapter: 8 in 2023, 7 in 2024, 7 in 2025 and 5 in 2026, all MCQs but three 2-mark answers. Fourteen are plain dot products, such as (7i − 8j + 9k)·(i − j + k) = 24, set in 2023 and again in 2025. Two more were repeated word for word: λ = −9 for perpendicular vectors (2024 and 2026), and |a + b| = |a − b| meaning a ⊥ b (2024 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmva-dot",
      name: "Dot product of unit vectors and in components",
      intuition:
        "i, j and k are at right angles to one another and each has length 1. So a unit vector dotted with itself gives 1 and with either of the others gives 0, and that is why matching components multiply and the rest vanish.",
      definition:
        "- \\(\\hat{i} \\cdot \\hat{i} = \\hat{j} \\cdot \\hat{j} = \\hat{k} \\cdot \\hat{k} = 1\\).\n" +
        "- \\(\\hat{i} \\cdot \\hat{j} = \\hat{j} \\cdot \\hat{k} = \\hat{k} \\cdot \\hat{i} = 0\\).\n" +
        "- \\((a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}) \\cdot (b_1\\hat{i} + b_2\\hat{j} + b_3\\hat{k}) = a_1b_1 + a_2b_2 + a_3b_3\\).\n" +
        "- The answer is a **number**, never a vector. The order does not matter: \\(\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}\\).\n" +
        "- Rearrange a jumbled vector into i, j, k order before multiplying.",
      formula: {
        label: "Dot product in components",
        latex: "\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 + a_3b_3",
      },
      authoredExample: {
        prompt: "Find \\((2\\hat{i} - \\hat{j} + 3\\hat{k}) \\cdot (\\hat{i} + 4\\hat{j} - 2\\hat{k})\\).",
        steps: [
          "Multiply matching components: \\(2 \\times 1\\), \\((-1) \\times 4\\), \\(3 \\times (-2)\\).",
          "Add: \\(2 - 4 - 6\\).",
        ],
        answer: "\\(-8\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\hat{k} \\cdot \\hat{k} + \\hat{i} \\cdot \\hat{k}\\).",
        steps: ["\\(\\hat{k} \\cdot \\hat{k} = 1\\) and \\(\\hat{i} \\cdot \\hat{k} = 0\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find \\((\\hat{k} - 3\\hat{j} + 2\\hat{i}) \\cdot (4\\hat{i} + \\hat{j})\\).", answer: "5" },
        { prompt: "Find \\(5\\hat{i} \\cdot (2\\hat{i} + 7\\hat{j})\\).", answer: "10" },
        { prompt: "Find \\((\\hat{i} + 2\\hat{j} + 3\\hat{k}) \\cdot (3\\hat{i} + 2\\hat{j} + \\hat{k})\\).", answer: "10" },
      ],
      pyqExampleId: "7ddb6b91-5d46-44e7-b9a5-87d0cc65977a",
      traps: [
        {
          title: "A vector as the answer",
          body: "\\(2\\hat{j} \\cdot (-3\\hat{k}) = 0\\), a number. The option \\(-6\\hat{i}\\) mixes the dot product up with the cross product.",
        },
        {
          title: "Jumbled order",
          body: "In \\((\\hat{j} - 2\\hat{i}) \\cdot (\\hat{k} + 3\\hat{i} - \\hat{j})\\) the i parts are \\(-2\\) and 3, not the first terms of each bracket. Rewrite as \\(-2\\hat{i} + \\hat{j}\\) and \\(3\\hat{i} - \\hat{j} + \\hat{k}\\) first: the answer is \\(-7\\).",
        },
        {
          title: "Unit vectors dotted with themselves",
          body: "\\(\\hat{i} \\cdot \\hat{i} = 1\\), not 0. Zero is for two different unit vectors.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-dotsquare",
      name: "a·a = |a|² and expanding |a ± b|²",
      intuition:
        "A vector dotted with itself gives the square of its length, because the angle with itself is 0 and cos 0 = 1. That turns any length question into algebra you can expand like a bracket.",
      definition:
        "- \\(\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2\\), also written \\(\\vec{a}^2\\) or \\(a^2\\). So \\((3\\hat{i} - 4\\hat{k})^2 = 9 + 16 = 25\\).\n" +
        "- \\(|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\,\\vec{a} \\cdot \\vec{b}\\).\n" +
        "- \\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2\\), since \\(\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}\\) and the middle terms cancel.\n" +
        "- If \\(|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|\\), squaring leaves \\(4\\,\\vec{a} \\cdot \\vec{b} = 0\\), so \\(\\vec{a} \\perp \\vec{b}\\).",
      formula: {
        label: "Square of a sum",
        latex: "|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\,\\vec{a} \\cdot \\vec{b}",
      },
      authoredExample: {
        prompt: "\\(\\vec{a}\\) and \\(\\vec{b}\\) are unit vectors and \\(|\\vec{a} + \\vec{b}| = \\sqrt{3}\\). Find the angle between them.",
        steps: [
          "Square: \\(3 = 1 + 1 + 2\\,\\vec{a} \\cdot \\vec{b}\\), so \\(\\vec{a} \\cdot \\vec{b} = \\dfrac{1}{2}\\).",
          "\\(\\vec{a} \\cdot \\vec{b} = 1 \\times 1 \\times \\cos\\theta\\), so \\(\\cos\\theta = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "If \\(|\\vec{a}| = 5\\) and \\(|\\vec{b}| = 3\\), find \\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b})\\).",
        steps: ["It equals \\(|\\vec{a}|^2 - |\\vec{b}|^2\\)."],
        answer: "16",
      },
      practiceSet: [
        { prompt: "Find \\((2\\hat{i} - \\hat{j} + 2\\hat{k})^2\\).", answer: "9" },
        { prompt: "\\(|\\vec{a}| = 1\\), \\(|\\vec{b}| = 2\\) and \\(\\vec{a} \\perp \\vec{b}\\). Find \\(|\\vec{a} + \\vec{b}|\\).", answer: "\\(\\sqrt{5}\\)" },
      ],
      pyqExampleId: "50bf747e-577a-4b2f-83e8-8f5048ea2bef",
      traps: [
        {
          title: "Squaring the components without adding",
          body: "\\((4\\hat{i} + 3\\hat{j})^2\\) is \\(16 + 9 = 25\\). It is not \\(4 + 3 = 7\\) or \\((4 + 3)^2 = 49\\), both printed as wrong options.",
        },
        {
          title: "Forgetting the 2 in the middle term",
          body: "\\(|\\vec{a} - \\vec{b}|^2 = 4 + 9 - 2(4) = 5\\). Dropping the 2 gives 9 and the wrong answer 3.",
        },
        {
          title: "Equal lengths, not equal vectors",
          body: "\\(|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|\\) says the vectors are perpendicular, not that \\(|\\vec{a}| = |\\vec{b}|\\). That second statement is a printed wrong option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-angle",
      name: "Angle between vectors and perpendicularity",
      intuition:
        "The dot product equals the two lengths times the cosine of the angle. Solve for the cosine. A zero dot product means a cosine of 0, a right angle.",
      definition:
        "- \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta\\), so \\(\\cos\\theta = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\), with \\(0 \\le \\theta \\le \\pi\\).\n" +
        "- \\(\\vec{a} \\perp \\vec{b}\\) exactly when \\(\\vec{a} \\cdot \\vec{b} = 0\\) (for non-zero vectors).\n" +
        "- To find an unknown that makes two vectors perpendicular, set the dot product to 0 and solve; a quadratic gives two answers.\n" +
        "- If the cosine is not a standard value, leave the answer as \\(\\cos^{-1}(\\ldots)\\).",
      formula: {
        label: "Angle between two vectors",
        latex: "\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the angle between \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{j} + \\hat{k}\\).",
        steps: [
          "Dot product: \\(0 + 1 + 0 = 1\\).",
          "Each length is \\(\\sqrt{2}\\), so \\(\\cos\\theta = \\dfrac{1}{\\sqrt{2} \\times \\sqrt{2}} = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(p\\) if \\(2\\hat{i} + p\\hat{j} + \\hat{k}\\) and \\(\\hat{i} - 2\\hat{j} + 3\\hat{k}\\) are perpendicular.",
        steps: ["\\(2 - 2p + 3 = 0\\)."],
        answer: "\\(p = \\dfrac{5}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the angle between \\(\\hat{i} - \\hat{j}\\) and \\(\\hat{j} - \\hat{k}\\).", answer: "\\(120^\\circ\\)" },
        { prompt: "Are \\(3\\hat{i} - 2\\hat{j} + \\hat{k}\\) and \\(2\\hat{i} + 4\\hat{j} + 2\\hat{k}\\) perpendicular?", answer: "Yes, the dot product is 0" },
        { prompt: "Find the angle between \\(\\vec{a}\\) and \\(\\vec{b}\\) if \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 1\\) and \\(\\vec{a} \\cdot \\vec{b} = \\sqrt{3}\\).", answer: "\\(30^\\circ\\)" },
      ],
      pyqExampleId: "d9a06abe-21c9-4f0e-89ac-770af8a1b011",
      traps: [
        {
          title: "Stopping at the dot product",
          body: "A zero dot product is the whole answer only for a right angle. Otherwise divide by both lengths before taking \\(\\cos^{-1}\\).",
        },
        {
          title: "Keeping only one root",
          body: "\\(x^2 + 3x - 10 = 0\\) gives \\(x = 2\\) and \\(x = -5\\). Both make the vectors perpendicular; give both.",
        },
        {
          title: "A negative cosine",
          body: "\\(\\cos\\theta = -\\dfrac{1}{2}\\) means \\(\\theta = 120^\\circ\\), not \\(60^\\circ\\). The angle between vectors runs from \\(0^\\circ\\) to \\(180^\\circ\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmva-projection",
      name: "Projection of one vector on another",
      intuition:
        "The projection is the shadow of a on the line of b: how far a reaches in b's direction. Only b's direction matters, so divide by b's length.",
      definition:
        "- The scalar projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) is \\(\\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|} = \\vec{a} \\cdot \\hat{b}\\).\n" +
        "- Divide by the length of the vector you project **on**, not the one being projected.\n" +
        "- It equals \\(|\\vec{a}|\\cos\\theta\\), so it is negative when the angle is obtuse.",
      formula: {
        label: "Projection of a on b",
        latex: "\\text{proj}_{\\vec{b}}\\,\\vec{a} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the projection of \\(2\\hat{i} + 3\\hat{j} + 2\\hat{k}\\) on \\(\\hat{i} + 2\\hat{j} + \\hat{k}\\).",
        steps: [
          "\\(\\vec{a} \\cdot \\vec{b} = 2 + 6 + 2 = 10\\).",
          "\\(|\\vec{b}| = \\sqrt{1 + 4 + 1} = \\sqrt{6}\\).",
        ],
        answer: "\\(\\dfrac{10}{\\sqrt{6}}\\)",
      },
      selfCheckExample: {
        prompt: "Find the projection of \\(3\\hat{i} + 4\\hat{j}\\) on \\(\\hat{i}\\).",
        steps: ["\\(|\\hat{i}| = 1\\) and the dot product is 3."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Find the projection of \\(\\hat{i} + \\hat{j} + \\hat{k}\\) on \\(\\hat{j}\\).", answer: "1" },
        { prompt: "Find the projection of \\(\\hat{i} - \\hat{j}\\) on \\(\\hat{i} + \\hat{j}\\).", answer: "0" },
      ],
      pyqExampleId: "79b3e008-92b6-4e37-abe3-fd4ff3faa51b",
      traps: [
        {
          title: "Dividing by the wrong length",
          body: "The projection of \\(\\hat{i} - 2\\hat{j} + \\hat{k}\\) on \\(4\\hat{i} - 4\\hat{j} + 7\\hat{k}\\) divides by 9, the length of the second vector: \\(\\dfrac{19}{9}\\). Dividing the other way round gives the printed wrong option \\(\\dfrac{9}{19}\\).",
        },
        {
          title: "Not dividing at all",
          body: "The dot product alone (35 for \\(\\hat{i} + 3\\hat{j} + 7\\hat{k}\\) on \\(2\\hat{i} - 3\\hat{j} + 6\\hat{k}\\)) is not the projection. Divide by 7 to get 5.",
        },
      ],
    },
  ],
};
