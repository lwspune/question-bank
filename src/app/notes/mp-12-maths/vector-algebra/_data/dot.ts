import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_VA_DOT_NOTE: SubtopicNote = {
  subtopicName: "Scalar (Dot) Product and Projection",
  title: "Scalar (Dot) Product and Projection",
  oneLineDefinition:
    "The dot product of two vectors is a real number, the product of their lengths and the cosine of the angle between them, found by multiplying matching components and adding.",
  whyItMatters:
    "12 questions, the most in this chapter: three in 2023, four in 2024, four in 2025 and one in 2026. Nine are 2-mark answers and three are one-mark parts. The angle between two vectors came every year, and the pair i + j − k and i − j + k was set as a true or false line in 2023 and as a 2-mark answer in 2025. A projection was asked in 2023, 2024 and 2025, and two short proofs came in 2023 (|a·b| ≤ |a||b|) and 2024 (Pythagoras for perpendicular vectors).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmva-dotmeaning",
      name: "The dot product and what its value says",
      intuition:
        "The dot product measures how much two arrows point the same way. Pointing together it is as big as it can be, at right angles it is zero, and pointing opposite ways it is as negative as it can be.",
      definition:
        "- For non-zero \\(\\vec{a}, \\vec{b}\\) at angle \\(\\theta\\): \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta\\), with \\(0 \\le \\theta \\le \\pi\\). The answer is a **real number**.\n" +
        "- In components: \\(\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 + a_3b_3\\), since \\(\\hat{i} \\cdot \\hat{i} = \\hat{j} \\cdot \\hat{j} = \\hat{k} \\cdot \\hat{k} = 1\\) and \\(\\hat{i} \\cdot \\hat{j} = \\hat{j} \\cdot \\hat{k} = \\hat{k} \\cdot \\hat{i} = 0\\).\n" +
        "- \\(\\theta = 0\\): \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\). \\(\\theta = \\pi\\): \\(\\vec{a} \\cdot \\vec{b} = -|\\vec{a}||\\vec{b}|\\). \\(\\theta = \\dfrac{\\pi}{2}\\): \\(\\vec{a} \\cdot \\vec{b} = 0\\).\n" +
        "- \\(\\vec{a} \\perp \\vec{b}\\) if and only if \\(\\vec{a} \\cdot \\vec{b} = 0\\). The product is commutative: \\(\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}\\).\n" +
        "- **Proof that \\(|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}||\\vec{b}|\\)** (Cauchy-Schwarz inequality), one step a line:\n" +
        "- If \\(\\vec{a} = \\vec{0}\\) or \\(\\vec{b} = \\vec{0}\\), both sides are 0 and the result holds.\n" +
        "- Otherwise \\(|\\vec{a} \\cdot \\vec{b}| = |\\vec{a}||\\vec{b}||\\cos\\theta|\\).\n" +
        "- Since \\(|\\cos\\theta| \\le 1\\), \\(|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}||\\vec{b}|\\).",
      formula: {
        label: "Scalar product",
        latex: "\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1b_1 + a_2b_2 + a_3b_3",
      },
      authoredExample: {
        prompt: "Two vectors have magnitudes 3 and 4 and the angle between them is \\(60^\\circ\\). Find their dot product.",
        steps: [
          "\\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta\\).",
          "\\(= 3 \\times 4 \\times \\cos 60^\\circ = 12 \\times \\dfrac{1}{2}\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Two vectors of magnitudes 2 and 5 point in exactly opposite directions. Find their dot product.",
        steps: ["Opposite directions means \\(\\theta = \\pi\\) and \\(\\cos\\pi = -1\\)."],
        answer: "\\(-10\\)",
      },
      practiceSet: [
        { prompt: "Find \\((\\hat{i} + 2\\hat{j} - \\hat{k}) \\cdot (3\\hat{i} - \\hat{j} + 4\\hat{k})\\).", answer: "\\(-3\\)" },
        { prompt: "If \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 3\\) and the angle between them is \\(\\dfrac{\\pi}{2}\\), find \\(\\vec{a} \\cdot \\vec{b}\\).", answer: "0" },
      ],
      pyqExampleId: "31e13e2d-93ee-4fb9-810b-f953fadddd46",
      traps: [
        {
          title: "An angle outside 0 to π",
          body: "The angle between two vectors lies from 0 to \\(\\pi\\). An option of \\(\\dfrac{3\\pi}{2}\\) can never be the angle, even though its cosine is also 0.",
        },
        {
          title: "Skipping the zero vector in a proof",
          body: "\\(\\cos\\theta\\) needs two non-zero vectors. A full proof of \\(|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}||\\vec{b}|\\) first deals with the case where one vector is \\(\\vec{0}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmva-findangle",
      name: "Finding the angle between two vectors",
      intuition:
        "Turn the definition round. The dot product is easy to compute from the components, and so are the two lengths, so the cosine of the angle is one division away.",
      definition:
        "- \\(\\cos\\theta = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\), then \\(\\theta = \\cos^{-1}\\left(\\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\right)\\).\n" +
        "- Three steps: the dot product, the two lengths, then divide.\n" +
        "- A standard value (\\(\\dfrac{1}{2}\\), \\(\\dfrac{1}{\\sqrt{2}}\\), 0, \\(-\\dfrac{1}{2}\\)) gives a standard angle. Any other value stays as \\(\\cos^{-1}\\) of the fraction.\n" +
        "- A negative cosine means an obtuse angle. To test a claimed angle (a true or false line), compute the cosine and compare.",
      formula: {
        label: "Angle between two vectors",
        latex: "\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the angle between \\(\\hat{i} + \\hat{j}\\) and \\(\\hat{k} - \\hat{j}\\).",
        steps: [
          "Write both in i, j, k order: \\((1, 1, 0)\\) and \\((0, -1, 1)\\).",
          "Dot product: \\(0 - 1 + 0 = -1\\).",
          "Lengths: \\(\\sqrt{1 + 1} = \\sqrt{2}\\) and \\(\\sqrt{1 + 1} = \\sqrt{2}\\).",
          "\\(\\cos\\theta = \\dfrac{-1}{\\sqrt{2} \\times \\sqrt{2}} = -\\dfrac{1}{2}\\), an obtuse angle.",
        ],
        answer: "\\(\\theta = \\dfrac{2\\pi}{3}\\)",
      },
      selfCheckExample: {
        prompt: "True or false: the angle between \\(\\hat{i} + \\hat{k}\\) and \\(\\hat{j} + \\hat{k}\\) is \\(60^\\circ\\).",
        steps: ["Dot product \\(0 + 0 + 1 = 1\\); each length is \\(\\sqrt{2}\\), so \\(\\cos\\theta = \\dfrac{1}{2}\\)."],
        answer: "True",
      },
      practiceSet: [
        { prompt: "Find the angle between \\(3\\hat{i} + 4\\hat{k}\\) and \\(4\\hat{i} - 3\\hat{k}\\).", answer: "\\(\\dfrac{\\pi}{2}\\)" },
        { prompt: "Find the angle between \\(2\\hat{i} + 2\\hat{j} - \\hat{k}\\) and \\(\\hat{i} - 2\\hat{j} + 2\\hat{k}\\).", answer: "\\(\\cos^{-1}\\left(-\\dfrac{4}{9}\\right)\\)" },
        { prompt: "Find the angle between \\(\\hat{i} - \\hat{j}\\) and \\(-\\hat{i} + \\hat{j}\\).", answer: "\\(\\pi\\)" },
      ],
      pyqExampleId: "feb584e4-d3e0-4c28-9f52-fa06bffe2b07",
      traps: [
        {
          title: "Dropping the minus sign",
          body: "A negative dot product gives a negative cosine and an obtuse angle. Write \\(\\cos^{-1}\\) of the negative fraction; dropping the sign gives the acute angle, which is wrong.",
        },
        {
          title: "Dividing by one length only",
          body: "In \\(\\cos\\theta = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\) both lengths go underneath. With lengths \\(\\sqrt{2}\\) and \\(\\sqrt{2}\\) the divisor is 2, not \\(\\sqrt{2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmva-selfdot",
      name: "a·a = |a|² and expanding dot products",
      intuition:
        "A vector makes angle 0 with itself and cos 0 = 1, so a dotted with a is the square of its length. With that, brackets of vectors open up just like ordinary algebra, as long as you keep the middle terms.",
      definition:
        "- \\(\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2\\).\n" +
        "- The dot product spreads over addition: \\(\\vec{a} \\cdot (\\vec{b} + \\vec{c}) = \\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}\\).\n" +
        "- \\(|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\,\\vec{a} \\cdot \\vec{b}\\).\n" +
        "- \\((\\vec{a} - \\vec{b}) \\cdot (\\vec{a} + \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2\\): the cross terms \\(\\vec{a} \\cdot \\vec{b}\\) and \\(-\\vec{b} \\cdot \\vec{a}\\) cancel.\n" +
        "- **Pythagoras for vectors** (proof, one step a line):\n" +
        "- \\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} + \\vec{b}) = |\\vec{a}|^2 + 2\\,\\vec{a} \\cdot \\vec{b} + |\\vec{b}|^2\\).\n" +
        "- This equals \\(|\\vec{a}|^2 + |\\vec{b}|^2\\) if and only if \\(\\vec{a} \\cdot \\vec{b} = 0\\).\n" +
        "- For non-zero vectors, \\(\\vec{a} \\cdot \\vec{b} = 0\\) if and only if \\(\\vec{a} \\perp \\vec{b}\\).",
      formula: {
        label: "Square of a sum",
        latex: "\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2, \\quad |\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\,\\vec{a} \\cdot \\vec{b}",
      },
      authoredExample: {
        prompt: "If \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = 3\\) and \\(\\vec{a} \\cdot \\vec{b} = 1\\), find \\(|\\vec{a} + \\vec{b}|\\).",
        steps: [
          "\\(|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2\\,\\vec{a} \\cdot \\vec{b}\\).",
          "\\(= 4 + 9 + 2 = 15\\).",
          "Take the square root.",
        ],
        answer: "\\(|\\vec{a} + \\vec{b}| = \\sqrt{15}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\vec{a}\\) and \\(\\vec{b}\\) are unit vectors with \\(\\vec{a} \\cdot \\vec{b} = \\dfrac{1}{2}\\). Find \\(|\\vec{a} - \\vec{b}|\\).",
        steps: ["\\(|\\vec{a} - \\vec{b}|^2 = 1 + 1 - 2 \\times \\dfrac{1}{2} = 1\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find \\((2\\hat{i} - \\hat{j} + 2\\hat{k}) \\cdot (2\\hat{i} - \\hat{j} + 2\\hat{k})\\).", answer: "9" },
        { prompt: "If \\(|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|\\) for non-zero \\(\\vec{a}, \\vec{b}\\), find the angle between them.", answer: "\\(90^\\circ\\), since squaring leaves \\(4\\,\\vec{a} \\cdot \\vec{b} = 0\\)" },
      ],
      pyqExampleId: "9aee641a-bda2-4c71-9c95-e79abd5a6279",
      traps: [
        {
          title: "Squares, not lengths",
          body: "\\((\\vec{x} - \\vec{a}) \\cdot (\\vec{x} + \\vec{a})\\) is \\(|\\vec{x}|^2 - |\\vec{a}|^2\\), not \\(|\\vec{x}| - |\\vec{a}|\\). Take the square root only at the end.",
        },
        {
          title: "Losing the middle term",
          body: "\\(|\\vec{a} + \\vec{b}|^2\\) has a \\(2\\,\\vec{a} \\cdot \\vec{b}\\) in the middle. Leaving it out is right only when the vectors are perpendicular, and that is exactly what the Pythagoras proof shows.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmva-shadow",
      name: "Projection of one vector on another",
      intuition:
        "Shine a light straight down onto the line of b. The shadow a casts on that line is its projection: how far a reaches along b's direction. Only the direction of b matters, so b is cut down to a unit vector first.",
      definition:
        "- The projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) is \\(\\vec{a} \\cdot \\hat{b} = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}\\).\n" +
        "- Divide by the length of the vector you project **on** (the second one).\n" +
        "- It equals \\(|\\vec{a}|\\cos\\theta\\): negative when the angle is obtuse, 0 when the vectors are perpendicular.\n" +
        "- The projection of \\(\\vec{a}\\) on \\(\\hat{i}\\), \\(\\hat{j}\\), \\(\\hat{k}\\) is its x, y, z component.",
      formula: {
        label: "Projection of a on b",
        latex: "\\text{projection of } \\vec{a} \\text{ on } \\vec{b} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) if \\(\\vec{a} \\cdot \\vec{b} = 12\\) and \\(\\vec{b} = 2\\hat{i} - \\hat{j} + 2\\hat{k}\\).",
        steps: [
          "\\(|\\vec{b}| = \\sqrt{4 + 1 + 4} = 3\\).",
          "Projection \\(= \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|} = \\dfrac{12}{3}\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "\\(|\\vec{a}| = 6\\) and the angle between \\(\\vec{a}\\) and \\(\\vec{b}\\) is \\(\\dfrac{2\\pi}{3}\\). Find the projection of \\(\\vec{a}\\) on \\(\\vec{b}\\).",
        steps: ["Projection \\(= |\\vec{a}|\\cos\\theta = 6 \\times \\left(-\\dfrac{1}{2}\\right)\\)."],
        answer: "\\(-3\\)",
      },
      practiceSet: [
        { prompt: "Find the projection of \\(4\\hat{i} + 3\\hat{j} - \\hat{k}\\) on \\(\\hat{j}\\).", answer: "3" },
        { prompt: "The projection of a non-zero vector \\(\\vec{a}\\) on a non-zero vector \\(\\vec{b}\\) is 0. Find the angle between them.", answer: "\\(\\dfrac{\\pi}{2}\\)" },
      ],
      pyqExampleId: "6f5368e0-3612-434c-9d3d-6f9d1e7bacf8",
      traps: [
        {
          title: "Dividing by the wrong length",
          body: "The projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) divides by \\(|\\vec{b}|\\). Dividing by \\(|\\vec{a}|\\) gives the projection of \\(\\vec{b}\\) on \\(\\vec{a}\\), a different number unless the lengths are equal.",
        },
        {
          title: "Stopping at the dot product",
          body: "The dot product alone is not the projection. In the 2023 question the dot product was 5 and the projection \\(\\dfrac{5}{\\sqrt{5}} = \\sqrt{5}\\). A root left in the denominator is still a correct answer.",
        },
      ],
    },
  ],
};
