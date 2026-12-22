import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_VA_DOT_NOTE: SubtopicNote = {
  subtopicName: "Scalar (Dot) Product and Projection",
  title: "Scalar (Dot) Product and Projection",
  oneLineDefinition:
    "The dot product of two vectors is a number: the product of their lengths and the cosine of the angle between them, or the sum of the products of matching components.",
  whyItMatters:
    "8 questions, the most in this chapter, two on each of the four papers. Six are one-mark MCQs or blanks and a projection came on every paper: along the x-axis (2024 MCQ), of i + j on i − j (2025 blank), on the y-axis (2026 Exam 2 blank) and of one vector on another for 2 marks (2026 Exam 1). The angle between two vectors was an MCQ in 2025 and 2026 Exam 2, the blank i·i + j·j came in 2026 Exam 1, and 2024 set a 3-mark answer on the length of a + b + c.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamva-dotrule",
      name: "The dot product and its component rule",
      intuition:
        "The dot product asks how much two arrows agree in direction. Along each axis the unit vectors agree perfectly with themselves and not at all with each other, so only matching components survive the multiplication.",
      definition:
        "- For non-zero \\(\\vec{a}, \\vec{b}\\) at angle \\(\\theta\\) (\\(0 \\le \\theta \\le \\pi\\)): \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta\\). The result is a **real number**, never a vector.\n" +
        "- \\(\\hat{i} \\cdot \\hat{i} = \\hat{j} \\cdot \\hat{j} = \\hat{k} \\cdot \\hat{k} = 1\\) (angle 0) and \\(\\hat{i} \\cdot \\hat{j} = \\hat{j} \\cdot \\hat{k} = \\hat{k} \\cdot \\hat{i} = 0\\) (angle \\(\\dfrac{\\pi}{2}\\)).\n" +
        "- So \\((a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}) \\cdot (b_1\\hat{i} + b_2\\hat{j} + b_3\\hat{k}) = a_1b_1 + a_2b_2 + a_3b_3\\).\n" +
        "- It is commutative, \\(\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}\\), and spreads over addition, \\(\\vec{a} \\cdot (\\vec{b} + \\vec{c}) = \\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}\\).\n" +
        "- For non-zero vectors, \\(\\vec{a} \\cdot \\vec{b} = 0\\) exactly when \\(\\vec{a} \\perp \\vec{b}\\).",
      formula: {
        label: "Scalar product",
        latex: "\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta = a_1b_1 + a_2b_2 + a_3b_3",
      },
      authoredExample: {
        prompt: "Find \\((3\\hat{i} - 2\\hat{j} + 5\\hat{k}) \\cdot (4\\hat{i} + \\hat{j} - 2\\hat{k})\\) and say what it tells you.",
        steps: [
          "Multiply matching components: \\(3 \\times 4 = 12\\), \\((-2) \\times 1 = -2\\), \\(5 \\times (-2) = -10\\).",
          "Add: \\(12 - 2 - 10 = 0\\).",
          "A zero dot product of two non-zero vectors means they are perpendicular.",
        ],
        answer: "0, so the two vectors are perpendicular",
      },
      selfCheckExample: {
        prompt: "Find \\(\\lambda\\) if \\(2\\hat{i} + \\lambda\\hat{j} + \\hat{k}\\) and \\(\\hat{i} - 2\\hat{j} + 3\\hat{k}\\) are perpendicular.",
        steps: ["Set the dot product to zero: \\(2 - 2\\lambda + 3 = 0\\)."],
        answer: "\\(\\lambda = \\dfrac{5}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find \\((\\hat{i} + 2\\hat{j}) \\cdot (3\\hat{j} - \\hat{k})\\).", answer: "6" },
        { prompt: "Find \\((2\\hat{i} - \\hat{j}) \\cdot (2\\hat{i} - \\hat{j})\\).", answer: "5, which is the square of the length of \\(2\\hat{i} - \\hat{j}\\)" },
      ],
      pyqExampleId: "dcb5d5c7-d7ba-4852-ad93-8078af3210ca",
      traps: [
        {
          title: "Mixing up i·i and i·j",
          body: "\\(\\hat{i} \\cdot \\hat{i} = 1\\) because the angle is 0, while \\(\\hat{i} \\cdot \\hat{j} = 0\\) because the angle is a right angle. The dot product of two different axis vectors is 0, not 1 and not \\(\\hat{k}\\).",
        },
        {
          title: "A vector as the answer",
          body: "A dot product is a number. Writing \\(12\\hat{i} - 2\\hat{j} - 10\\hat{k}\\) for \\((3\\hat{i} - 2\\hat{j} + 5\\hat{k}) \\cdot (4\\hat{i} + \\hat{j} - 2\\hat{k})\\) stops one step short: add the three products.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamva-angle",
      name: "The angle between two vectors",
      intuition:
        "Turn the definition round: divide the dot product by the two lengths and you are left with the cosine of the angle. A cosine of 1 means the arrows point together, minus 1 means they point exactly opposite.",
      definition:
        "- \\(\\cos\\theta = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|}\\), with \\(0 \\le \\theta \\le \\pi\\).\n" +
        "- \\(\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\): \\(\\theta = 0\\), same direction.\n" +
        "- \\(\\vec{a} \\cdot \\vec{b} = -|\\vec{a}||\\vec{b}|\\): \\(\\theta = \\pi\\), opposite directions.\n" +
        "- \\(\\vec{a} \\cdot \\vec{b} = 0\\): \\(\\theta = \\dfrac{\\pi}{2}\\). A positive dot product means an acute angle, a negative one an obtuse angle.\n" +
        "- With components, work three things in order: the dot product, the two lengths, then the division.",
      formula: {
        label: "Angle between two vectors",
        latex: "\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}, \\quad 0 \\le \\theta \\le \\pi",
      },
      authoredExample: {
        prompt: "Find the angle between \\(\\vec{a}\\) and \\(\\vec{b}\\) if \\(|\\vec{a}| = 2\\), \\(|\\vec{b}| = \\sqrt{2}\\) and \\(\\vec{a} \\cdot \\vec{b} = -2\\).",
        steps: [
          "\\(\\cos\\theta = \\dfrac{-2}{2 \\times \\sqrt{2}} = -\\dfrac{1}{\\sqrt{2}}\\).",
          "The cosine is negative, so the angle is obtuse.",
          "\\(\\cos\\dfrac{3\\pi}{4} = -\\dfrac{1}{\\sqrt{2}}\\).",
        ],
        answer: "\\(\\theta = \\dfrac{3\\pi}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between \\(\\hat{i} + 2\\hat{j} - \\hat{k}\\) and \\(2\\hat{i} + \\hat{j} + \\hat{k}\\).",
        steps: ["Dot product \\(2 + 2 - 1 = 3\\); both lengths are \\(\\sqrt{6}\\), so \\(\\cos\\theta = \\dfrac{3}{6} = \\dfrac{1}{2}\\)."],
        answer: "\\(\\dfrac{\\pi}{3}\\)",
      },
      practiceSet: [
        { prompt: "If \\(|\\vec{a}| = 4\\), \\(|\\vec{b}| = 3\\) and \\(\\vec{a} \\cdot \\vec{b} = 6\\), find the angle between \\(\\vec{a}\\) and \\(\\vec{b}\\).", answer: "\\(\\dfrac{\\pi}{3}\\)" },
        { prompt: "Two unit vectors have dot product \\(-\\dfrac{1}{2}\\). Find the angle between them.", answer: "\\(\\dfrac{2\\pi}{3}\\)" },
      ],
      pyqExampleId: "b7091402-e0c9-4636-9ce4-409532667673",
      traps: [
        {
          title: "Only one length underneath",
          body: "Both magnitudes go in the denominator. With lengths 2 and \\(\\sqrt{2}\\) the divisor is \\(2\\sqrt{2}\\); dividing by 2 alone gives a cosine of \\(-1\\) and the wrong angle \\(\\pi\\).",
        },
        {
          title: "The same cosine in two forms",
          body: "\\(\\dfrac{\\sqrt{2}}{2}\\) and \\(\\dfrac{1}{\\sqrt{2}}\\) are the same number, so both give \\(\\dfrac{\\pi}{4}\\). Rationalise or not, but do not pick \\(\\dfrac{\\pi}{6}\\) because the fraction looks unfamiliar.",
        },
        {
          title: "An angle outside 0 to π",
          body: "The angle between two vectors is never more than \\(\\pi\\). A cosine of \\(-1\\) gives \\(\\pi\\) itself, not \\(2\\pi\\) and not \\(-\\pi\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamva-proj",
      name: "Projection of a vector on another vector or an axis",
      intuition:
        "Hold a stick under a lamp placed directly above a line. The shadow of the stick on the line is its projection. Tilt the stick away from the line and the shadow shortens; at a right angle it vanishes.",
      definition:
        "- The projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) is \\(\\vec{a} \\cdot \\hat{b} = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}\\). Divide by the length of the vector you project **on**.\n" +
        "- It equals \\(|\\vec{a}|\\cos\\theta\\): positive for an acute angle, 0 for perpendicular vectors, negative for an obtuse angle.\n" +
        "- On the axes: the projection of \\(a_1\\hat{i} + a_2\\hat{j} + a_3\\hat{k}\\) on the x-axis is \\(\\vec{a} \\cdot \\hat{i} = a_1\\), on the y-axis \\(a_2\\), on the z-axis \\(a_3\\), each with its sign.\n" +
        "- The projection **vector** of \\(\\vec{a}\\) on \\(\\vec{b}\\) is \\((\\vec{a} \\cdot \\hat{b})\\,\\hat{b}\\); a question asking for the projection wants the number.",
      formula: {
        label: "Projection of a on b",
        latex: "\\text{projection of } \\vec{a} \\text{ on } \\vec{b} = \\vec{a} \\cdot \\hat{b} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}",
      },
      authoredExample: {
        prompt: "Find the projection of \\(\\vec{a} = 3\\hat{i} - \\hat{j} + 4\\hat{k}\\) on \\(\\vec{b} = 2\\hat{i} + 3\\hat{j} + 6\\hat{k}\\).",
        steps: [
          "Projection \\(= \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|}\\).",
          "\\(\\vec{a} \\cdot \\vec{b} = 6 - 3 + 24 = 27\\).",
          "\\(|\\vec{b}| = \\sqrt{4 + 9 + 36} = 7\\).",
          "Projection \\(= \\dfrac{27}{7}\\).",
        ],
        answer: "\\(\\dfrac{27}{7}\\)",
      },
      selfCheckExample: {
        prompt: "Write the projection of \\(5\\hat{i} - 3\\hat{j} + 8\\hat{k}\\) on the z-axis.",
        steps: ["Dot with \\(\\hat{k}\\): only the \\(\\hat{k}\\) component survives."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Find the projection of \\(\\hat{i} + 4\\hat{j} - \\hat{k}\\) on \\(\\hat{i} - 2\\hat{j} + 2\\hat{k}\\).", answer: "\\(-3\\), since the dot product is \\(-9\\) and the length is 3" },
        { prompt: "The projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) is 4 and \\(|\\vec{b}| = 5\\). Find \\(\\vec{a} \\cdot \\vec{b}\\).", answer: "20" },
      ],
      pyqExampleId: "0b09f0bc-3e56-4e2f-9c6d-354c7b995698",
      traps: [
        {
          title: "Dividing by the length of a",
          body: "Projection of \\(\\vec{a}\\) on \\(\\vec{b}\\) divides by \\(|\\vec{b}|\\). Dividing by \\(|\\vec{a}|\\) gives the projection of \\(\\vec{b}\\) on \\(\\vec{a}\\), which is a different number unless the two lengths match.",
        },
        {
          title: "Dropping the sign on an axis",
          body: "The projection of \\(5\\hat{i} - 3\\hat{j} + 8\\hat{k}\\) on the y-axis is \\(-3\\), not 3 and not the length \\(\\sqrt{98}\\). A blank wants the component with its sign.",
        },
        {
          title: "Perpendicular means zero",
          body: "When the dot product is 0 the projection is 0, whatever the lengths. Recognise a perpendicular pair at a glance and write 0 at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamva-squares",
      name: "Squaring a sum of vectors",
      intuition:
        "A vector dotted with itself is the square of its length, because the angle with itself is 0. That lets you open brackets of vectors like ordinary algebra and turn a length you cannot see into dot products you can.",
      definition:
        "- \\(\\vec{a} \\cdot \\vec{a} = |\\vec{a}|^2\\).\n" +
        "- \\(|\\vec{a} \\pm \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2\\,\\vec{a} \\cdot \\vec{b}\\).\n" +
        "- \\(|\\vec{a} + \\vec{b} + \\vec{c}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a})\\).\n" +
        "- \\((\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = |\\vec{a}|^2 - |\\vec{b}|^2\\).\n" +
        "- Perpendicular conditions turn into dot products equal to 0. Add them if one alone does not give the sum you need.\n" +
        "- Take the square root only on the last line.",
      formula: {
        label: "Square of a sum",
        latex: "|\\vec{a} + \\vec{b} + \\vec{c}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + |\\vec{c}|^2 + 2(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a})",
      },
      authoredExample: {
        prompt: "\\(\\vec{a}, \\vec{b}, \\vec{c}\\) are unit vectors with \\(\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}\\). Find \\(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a}\\).",
        steps: [
          "\\(|\\vec{a} + \\vec{b} + \\vec{c}|^2 = 0\\), since the sum is the zero vector.",
          "Expand: \\(1 + 1 + 1 + 2(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a}) = 0\\).",
          "\\(2(\\vec{a} \\cdot \\vec{b} + \\vec{b} \\cdot \\vec{c} + \\vec{c} \\cdot \\vec{a}) = -3\\).",
        ],
        answer: "\\(-\\dfrac{3}{2}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(|\\vec{a}| = 1\\), \\(|\\vec{b}| = 6\\) and \\(\\vec{a} \\cdot \\vec{b} = 2\\), find \\(|\\vec{a} - \\vec{b}|\\).",
        steps: ["\\(|\\vec{a} - \\vec{b}|^2 = 1 + 36 - 2 \\times 2 = 33\\)."],
        answer: "\\(\\sqrt{33}\\)",
      },
      practiceSet: [
        { prompt: "If \\(|\\vec{a}| = 6\\) and \\(|\\vec{b}| = 2\\), find \\((2\\vec{a} + \\vec{b}) \\cdot (2\\vec{a} - \\vec{b})\\).", answer: "140, since it equals \\(4|\\vec{a}|^2 - |\\vec{b}|^2 = 144 - 4\\)" },
        { prompt: "\\(\\vec{a}\\) and \\(\\vec{b}\\) are unit vectors and \\(|\\vec{a} + \\vec{b}| = \\sqrt{3}\\). Find \\(\\vec{a} \\cdot \\vec{b}\\).", answer: "\\(\\dfrac{1}{2}\\), since \\(3 = 1 + 1 + 2\\,\\vec{a} \\cdot \\vec{b}\\)" },
      ],
      pyqExampleId: "85f59a0a-03ed-4b35-be04-83925b885182",
      traps: [
        {
          title: "Adding the lengths",
          body: "\\(|\\vec{a} + \\vec{b} + \\vec{c}|\\) is not \\(|\\vec{a}| + |\\vec{b}| + |\\vec{c}|\\). Three mutually perpendicular vectors of lengths 2, 3 and 6 add to a vector of length \\(\\sqrt{4 + 9 + 36} = 7\\), not 11.",
        },
        {
          title: "Using one condition alone",
          body: "\\(\\vec{a} \\perp (\\vec{b} + \\vec{c})\\) gives \\(\\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c} = 0\\), not \\(\\vec{a} \\cdot \\vec{b} = 0\\). Write all three conditions and add them to get the bracket the expansion needs.",
        },
        {
          title: "Stopping at the square",
          body: "The expansion gives \\(|\\vec{a} + \\vec{b} + \\vec{c}|^2\\). The question asks for the length, so the last line takes the square root.",
        },
      ],
    },
  ],
};
