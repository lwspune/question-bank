import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_VA_DOT_NOTE: SubtopicNote = {
  subtopicName: "Scalar (Dot) Product and Projection",
  title: "Scalar (Dot) Product and Projection",
  oneLineDefinition:
    "a · b = |a||b| cos θ, which in components is a₁b₁ + a₂b₂ + a₃b₃; it gives angles, perpendicularity, projections and lengths.",
  whyItMatters:
    "52 questions: 7 in 2023, 13 in 2024, 14 in 2025 and 18 in 2026, more than half the chapter. 15 square a vector expression: a + b + c = 0 came six times (with |a|, |b|, |c| = 3, 4, 2 in 2025 and 2026), and sin(θ/2) = ½|a − b| for unit vectors twice. The angle between two vectors came 12 times, the pair (2, 1, 3) and (3, −2, 1) in both 2023 and 2024. Finding λ for perpendicular vectors came 10 times. Projections, right-angled triangles and the inequalities |a · b| ≤ |a||b| and |a + b| ≤ |a| + |b| came 5 times each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmva-angle",
      name: "Dot product and the angle between vectors",
      intuition:
        "The dot product multiplies matching components and adds. Geometrically it is length times length times the cosine of the angle, so dividing by the two lengths leaves cos θ.",
      definition:
        "- \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}|\\,|\\vec{b}|\\cos\\theta\\), a scalar, with \\(0 \\le \\theta \\le \\pi\\).\n" +
        "- In components: \\(\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 + a_3b_3\\).\n" +
        "- \\(\\hat{i} \\cdot \\hat{i} = \\hat{j} \\cdot \\hat{j} = \\hat{k} \\cdot \\hat{k} = 1\\) and \\(\\hat{i} \\cdot \\hat{j} = \\hat{j} \\cdot \\hat{k} = \\hat{k} \\cdot \\hat{i} = 0\\).\n" +
        "- \\(\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2\\), and \\(\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}\\).",
      formula: {
        label: "Angle between two vectors",
        latex: "\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the angle between \\(\\hat{i} - \\hat{j}\\) and \\(\\hat{j} - \\hat{k}\\).",
        steps: [
          "\\(\\vec{a} \\cdot \\vec{b} = 0 - 1 + 0 = -1\\).",
          "\\(|\\vec{a}| = |\\vec{b}| = \\sqrt{2}\\), so \\(\\cos\\theta = -\\dfrac{1}{2}\\).",
        ],
        answer: "θ = 120°",
      },
      selfCheckExample: {
        prompt: "Find \\(2\\hat{i} \\cdot \\hat{i} - \\hat{j} \\cdot \\hat{k} + 3\\hat{k} \\cdot \\hat{k}\\).",
        steps: ["\\(2(1) - 0 + 3(1)\\)."],
        answer: "5",
      },
      practiceSet: [
        { prompt: "If \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 3\\) and \\(\\vec{a} \\cdot \\vec{b} = -3\\), find the angle between them.", answer: "\\(\\dfrac{2\\pi}{3}\\)" },
        { prompt: "Two vectors of equal magnitude make 60° and have dot product 8. Find their magnitude.", answer: "4" },
      ],
      pyqExampleId: "5613b82f-4a2b-4162-b1f0-0e64c18639d7",
      traps: [
        {
          title: "Negative cosine",
          body: "θ lies between 0 and π. A negative \\(\\cos\\theta\\) means an obtuse angle, not a negative one.",
        },
        {
          title: "Mixed unit products",
          body: "\\(\\hat{i} \\cdot \\hat{j} = 0\\), not 1. Only a unit vector dotted with itself gives 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-perp",
      name: "Perpendicular vectors",
      intuition:
        "cos 90° = 0, so two non-zero vectors are perpendicular exactly when their dot product is zero. An unknown λ then comes from one linear equation.",
      definition:
        "- For non-zero \\(\\vec{a}\\) and \\(\\vec{b}\\): \\(\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0\\).\n" +
        "- To find λ: write \\(a_1b_1 + a_2b_2 + a_3b_3 = 0\\) and solve.\n" +
        "- To show two expressions are perpendicular, such as \\(\\vec{a} + \\vec{b}\\) and \\(\\vec{a} - \\vec{b}\\), find each vector first, then their dot product.",
      formula: {
        label: "Perpendicularity",
        latex: "\\vec{a} \\perp \\vec{b} \\iff a_1b_1 + a_2b_2 + a_3b_3 = 0",
      },
      authoredExample: {
        prompt: "Find λ if \\(3\\hat{i} - 2\\hat{j} + \\lambda\\hat{k}\\) is perpendicular to \\(\\hat{i} + 4\\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(3 - 8 + 2\\lambda = 0\\).",
          "\\(2\\lambda = 5\\).",
        ],
        answer: "\\(\\lambda = \\dfrac{5}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Are \\(\\hat{i} + \\hat{j} - \\hat{k}\\) and \\(2\\hat{i} - \\hat{j} + \\hat{k}\\) perpendicular?",
        steps: ["\\(2 - 1 - 1 = 0\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Find λ if \\(\\lambda\\hat{i} + \\hat{j} + 2\\hat{k}\\) is perpendicular to \\(3\\hat{i} - \\lambda\\hat{j} + \\hat{k}\\).", answer: "λ = −1" },
        { prompt: "If \\(|\\vec{a}| = |\\vec{b}|\\), show that \\(\\vec{a} + \\vec{b}\\) and \\(\\vec{a} - \\vec{b}\\) are perpendicular.", answer: "\\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2 = 0\\)" },
      ],
      pyqExampleId: "26d6fadc-326f-4ca3-8e1d-919539f4781b",
      traps: [
        {
          title: "A sign inside the vector",
          body: "In \\(2\\hat{i} + \\hat{j} - \\lambda\\hat{k}\\) the k-component is \\(-\\lambda\\). Carry the minus into the product.",
        },
        {
          title: "Zero vectors",
          body: "\\(\\vec{a} \\cdot \\vec{b} = 0\\) also holds if one vector is zero. Perpendicularity needs both to be non-zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-proj",
      name: "Projection of one vector on another",
      intuition:
        "The projection of a on b is the length of a's shadow on the line of b. It is |a| cos θ, which is the dot product divided by the length of b.",
      definition:
        "- Projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) (a scalar): \\(\\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|} = \\vec{a} \\cdot \\hat{b}\\).\n" +
        "- Projection vector of \\(\\vec{a}\\) on \\(\\vec{b}\\): \\(\\left(\\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}\\).\n" +
        "- The projection is negative when the angle is obtuse and zero when the vectors are perpendicular.\n" +
        "- The projection of a on b and of b on a are different in general: one divides by |b|, the other by |a|.",
      formula: {
        label: "Projection of a on b",
        latex: "\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the projection of \\(3\\hat{i} + 4\\hat{j}\\) on \\(2\\hat{i} + \\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(\\vec{a} \\cdot \\vec{b} = 6 + 4 + 0 = 10\\).",
          "\\(|\\vec{b}| = \\sqrt{4 + 1 + 4} = 3\\).",
        ],
        answer: "\\(\\dfrac{10}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the projection of \\(4\\hat{i} - 3\\hat{j}\\) on \\(\\hat{i}\\).",
        steps: ["\\(\\dfrac{4}{1}\\)."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Find the projection of \\(\\hat{i} + 2\\hat{j} + 2\\hat{k}\\) on \\(3\\hat{i} + 4\\hat{k}\\).", answer: "\\(\\dfrac{11}{5}\\)" },
        { prompt: "Now find the projection of \\(3\\hat{i} + 4\\hat{k}\\) on \\(\\hat{i} + 2\\hat{j} + 2\\hat{k}\\).", answer: "\\(\\dfrac{11}{3}\\)" },
      ],
      pyqExampleId: "6c58d8ea-dd2a-4433-aec6-aa4a05f68bc3",
      traps: [
        {
          title: "Dividing by the wrong length",
          body: "Projection on \\(\\vec{b}\\) divides by \\(|\\vec{b}|\\), the vector you project onto.",
        },
        {
          title: "Dropping the sign",
          body: "A negative projection is a correct answer: the angle is obtuse.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-right",
      name: "Right-angled triangle from three points",
      intuition:
        "Find the three side vectors. If two of them have a zero dot product, they meet at a right angle.",
      definition:
        "- From position vectors \\(\\vec{a}, \\vec{b}, \\vec{c}\\): \\(\\overrightarrow{AB} = \\vec{b} - \\vec{a}\\), \\(\\overrightarrow{BC} = \\vec{c} - \\vec{b}\\), \\(\\overrightarrow{CA} = \\vec{a} - \\vec{c}\\).\n" +
        "- These add to \\(\\vec{0}\\); if no two are parallel, A, B, C form a triangle.\n" +
        "- Test the dot product of each pair; a zero names the right angle.\n" +
        "- Or use lengths: if \\(|\\overrightarrow{AB}|^2 + |\\overrightarrow{CA}|^2 = |\\overrightarrow{BC}|^2\\), the right angle is at A.",
      formula: {
        label: "Right angle at A",
        latex: "\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0",
      },
      authoredExample: {
        prompt: "Show that A(1, 1, 1), B(2, 3, 1), C(3, 0, 1) form a right-angled triangle.",
        steps: [
          "\\(\\overrightarrow{AB} = \\hat{i} + 2\\hat{j}\\), \\(\\overrightarrow{AC} = 2\\hat{i} - \\hat{j}\\).",
          "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2 - 2 = 0\\), and the two are not parallel.",
        ],
        answer: "Right angle at A",
      },
      selfCheckExample: {
        prompt: "\\(\\overrightarrow{AB} = 3\\hat{i} + \\hat{j}\\) and \\(\\overrightarrow{AC} = -\\hat{i} + 3\\hat{j} + 2\\hat{k}\\). Is the angle at A a right angle?",
        steps: ["\\(-3 + 3 + 0 = 0\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Squared side lengths of a triangle are 9, 16 and 25. Is it right-angled?", answer: "Yes, 9 + 16 = 25" },
        { prompt: "Where is the right angle in P(0, 0, 0), Q(1, 1, 0), R(1, −1, 0)?", answer: "At P" },
      ],
      pyqExampleId: "7b217ae6-1935-4acf-aa4e-6f570871a573",
      traps: [
        {
          title: "Testing only one vertex",
          body: "The right angle may be at B or C. Check every pair of sides until one dot product is zero.",
        },
        {
          title: "Mixing directions",
          body: "For the angle at A, use two vectors leaving A: \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-mag",
      name: "Squaring a vector expression",
      intuition:
        "A length is hard to work with, but its square is a dot product, and dot products expand like ordinary algebra. Square, expand, then put in what you know.",
      definition:
        "- \\(|\\vec{a}|^2 = \\vec{a} \\cdot \\vec{a}\\).\n" +
        "- \\(|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 \\pm 2\\,\\vec{a} \\cdot \\vec{b} + |\\vec{b}|^2\\).\n" +
        "- \\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2\\).\n" +
        "- If \\(\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}\\), dot it with itself: \\(|\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a}) = 0\\).\n" +
        "- For unit vectors at angle θ: \\(|\\hat{a} - \\hat{b}|^2 = 2 - 2\\cos\\theta\\); then use \\(1 - \\cos\\theta = 2\\sin^2\\dfrac{\\theta}{2}\\).",
      formula: {
        label: "Square of a sum",
        latex: "|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\,\\vec{a} \\cdot \\vec{b} + |\\vec{b}|^2",
      },
      authoredExample: {
        prompt: "If \\(|\\vec{a}| = 3\\), \\(|\\vec{b}| = 5\\) and \\(\\vec{a} \\cdot \\vec{b} = 6\\), find \\(|\\vec{a} + \\vec{b}|\\).",
        steps: [
          "\\(|\\vec{a} + \\vec{b}|^2 = 9 + 2(6) + 25 = 46\\).",
        ],
        answer: "\\(\\sqrt{46}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\vec{a}\\) and \\(\\vec{b}\\) are perpendicular unit vectors. Find \\(|\\vec{a} - \\vec{b}|\\).",
        steps: ["\\(1 - 0 + 1 = 2\\)."],
        answer: "\\(\\sqrt{2}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}\\) with \\(|\\vec{a}| = 1\\), \\(|\\vec{b}| = 2\\), \\(|\\vec{c}| = 2\\), find \\(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a}\\).", answer: "\\(-\\dfrac{9}{2}\\)" },
        { prompt: "If \\(|\\vec{a}| = 2\\) and \\((\\vec{x} - \\vec{a}) \\cdot (\\vec{x} + \\vec{a}) = 5\\), find \\(|\\vec{x}|\\).", answer: "3" },
      ],
      pyqExampleId: "7abe994d-f6fb-438d-862b-28f8f2e279e0",
      traps: [
        {
          title: "Adding lengths",
          body: "\\(|\\vec{a} + \\vec{b}|\\) is not \\(|\\vec{a}| + |\\vec{b}|\\) unless the vectors point the same way. Square and expand.",
        },
        {
          title: "Losing the 2",
          body: "The cross term is \\(2\\,\\vec{a} \\cdot \\vec{b}\\), and \\(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a}\\) comes out with a factor 2 in front.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-ineq",
      name: "Two inequalities",
      intuition:
        "A cosine is never more than 1 in size, so the dot product never beats the product of the lengths. And a straight path is never longer than two sides of a triangle.",
      definition:
        "- **Cauchy–Schwarz:** \\(|\\vec{a} \\cdot \\vec{b}| = |\\vec{a}|\\,|\\vec{b}|\\,|\\cos\\theta| \\le |\\vec{a}|\\,|\\vec{b}|\\), because \\(|\\cos\\theta| \\le 1\\). Equality when the vectors are parallel.\n" +
        "- **Triangle inequality:** \\(|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\,\\vec{a} \\cdot \\vec{b} + |\\vec{b}|^2 \\le |\\vec{a}|^2 + 2|\\vec{a}|\\,|\\vec{b}| + |\\vec{b}|^2 = (|\\vec{a}| + |\\vec{b}|)^2\\). Both sides are non-negative, so take square roots.\n" +
        "- If \\(\\vec{a}\\) or \\(\\vec{b}\\) is \\(\\vec{0}\\), both inequalities hold with equality; say so first in a proof.",
      formula: {
        label: "The two results",
        latex: "|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|, \\quad |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|",
      },
      authoredExample: {
        prompt: "Check \\(|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|\\) for \\(\\vec{a} = \\hat{i} + 2\\hat{j} + 2\\hat{k}\\) and \\(\\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(\\vec{a} \\cdot \\vec{b} = 2 - 2 + 4 = 4\\).",
          "\\(|\\vec{a}| = |\\vec{b}| = 3\\), so \\(|\\vec{a}|\\,|\\vec{b}| = 9\\).",
        ],
        answer: "4 ≤ 9",
      },
      selfCheckExample: {
        prompt: "When does \\(|\\vec{a} \\cdot \\vec{b}| = |\\vec{a}|\\,|\\vec{b}|\\)?",
        steps: ["\\(|\\cos\\theta| = 1\\)."],
        answer: "When θ = 0 or π, that is, the vectors are parallel",
      },
      practiceSet: [
        { prompt: "Check the triangle inequality for \\(\\vec{a} = 3\\hat{i}\\) and \\(\\vec{b} = 4\\hat{j}\\).", answer: "5 ≤ 7" },
        { prompt: "When is \\(|\\vec{a} + \\vec{b}| = |\\vec{a}| + |\\vec{b}|\\)?", answer: "When the vectors point the same way" },
      ],
      pyqExampleId: "38cdc652-4604-4473-a9bc-cfcf67ba5baa",
      traps: [
        {
          title: "Using a · b ≤ |a · b| without saying so",
          body: "The triangle step needs \\(\\vec{a} \\cdot \\vec{b} \\le |\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|\\). Write both links.",
        },
        {
          title: "Square roots of an inequality",
          body: "You may take square roots only because both sides are non-negative. State it.",
        },
      ],
    },
  ],
};
