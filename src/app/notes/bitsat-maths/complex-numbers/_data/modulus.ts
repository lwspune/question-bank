import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_CN_MODULUS_NOTE: SubtopicNote = {
  subtopicName: "Algebra, Modulus and Conjugate",
  title: "Algebra, Modulus and Conjugate",
  oneLineDefinition:
    "Equations with the conjugate or modulus, purely imaginary roots and bounds from the triangle inequality.",
  whyItMatters:
    "3 questions, 2 of them HARD. The identity linking modulus and conjugate does most of the work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmcn-conj",
      name: "Conjugate and purely imaginary roots",
      intuition:
        "Multiplying a number by its conjugate gives the square of its length. This turns a modulus into ordinary algebra.",
      definition:
        "- \\(z\\bar z=|z|^2\\)\n" +
        "- **Purely real**: \\(z=\\bar z\\). **Purely imaginary**: \\(z+\\bar z=0\\).\n" +
        "- For a purely imaginary root, put \\(z=iy\\) with \\(y\\) real.\n" +
        "- Then equate the real and imaginary parts.\n" +
        "- \\(|a|=1\\) means \\(a=\\cos\\alpha+i\\sin\\alpha\\).",
      formula: {
        label: "Modulus and conjugate",
        latex: "|z|^2=z\\bar z",
      },
      authoredExample: {
        prompt: "How many complex numbers satisfy \\(\\bar z=z^2\\)?",
        steps: [
          "Taking moduli, \\(|z|=|z|^2\\), so \\(|z|=0\\) or \\(1\\).",
          "If \\(|z|=1\\), then \\(\\bar z=\\dfrac1z\\) and \\(z^3=1\\).",
          "So \\(z=0\\) or a cube root of unity.",
        ],
        answer: "\\(4\\)",
      },
      selfCheckExample: {
        prompt: "Find the purely imaginary root of \\(z^2+(1-2i)z-2i=0\\).",
        steps: [
          "Put \\(z=iy\\): \\((2y-y^2)+i(y-2)=0\\).",
        ],
        answer: "\\(z=2i\\)",
      },
      practiceSet: [
        { prompt: "\\(|3-4i|^2\\)?", answer: "\\(25\\)" },
        { prompt: "\\(z+\\bar z\\) for \\(z=x+iy\\)?", answer: "\\(2x\\)" },
        { prompt: "Solve \\(z\\bar z=0\\).", answer: "\\(z=0\\)" },
        { prompt: "\\(\\dfrac1z\\) when \\(|z|=1\\)?", answer: "\\(\\bar z\\)" },
      ],
      pyqExampleId: "14db0b27-97d1-4b94-aef4-98cd789f719a",
      traps: [
        {
          title: "Counting a whole line",
          body: "Some conditions fix only one part of \\(z\\). Then every point on a line works, not two or three points.",
        },
        {
          title: "Do not square i wrongly",
          body: "With \\(z=iy\\), \\(z^2=-y^2\\). A lost minus sign changes the modulus condition.",
        },
        {
          title: "Testing the options",
          body: "If an option does not have modulus \\(1\\), it cannot be a value of \\(a\\) with \\(|a|=1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmcn-triangle",
      name: "Bounds from the triangle inequality",
      intuition:
        "The length of a sum is at most the sum of the lengths. That gives a bound using only \\(|z|\\).",
      definition:
        "- \\(|z_1+z_2|\\le|z_1|+|z_2|\\)\n" +
        "- \\(|z_1+z_2|\\ge\\big||z_1|-|z_2|\\big|\\)\n" +
        "- \\(|z_1z_2|=|z_1||z_2|\\)\n" +
        "- \\(|\\cos\\theta|\\le1\\) removes the angle from a bound.\n" +
        "- Set \\(r=|z|\\) and solve an inequality in \\(r\\).",
      formula: {
        label: "Triangle inequality",
        latex: "|z_1+z_2|\\le|z_1|+|z_2|",
      },
      authoredExample: {
        prompt: "\\(|z^2+4z|>5\\). What must \\(|z|\\) exceed?",
        steps: [
          "\\(5<|z|^2+4|z|\\).",
          "\\((r+5)(r-1)>0\\).",
        ],
        answer: "\\(|z|>1\\)",
      },
      selfCheckExample: {
        prompt: "If \\(|z|=2\\), find the least value of \\(|z-5|\\).",
        steps: [
          "\\(|z-5|\\ge5-2\\).",
        ],
        answer: "\\(3\\)",
      },
      practiceSet: [
        { prompt: "Largest \\(|z+3+4i|\\) for \\(|z|=1\\)?", answer: "\\(6\\)" },
        { prompt: "Largest \\(|z^2+2z|\\) for \\(|z|\\le2\\)?", answer: "\\(8\\)" },
        { prompt: "\\(|(1+i)(3+4i)|\\)?", answer: "\\(5\\sqrt2\\)" },
        { prompt: "Least \\(|z+10|\\) for \\(|z|=4\\)?", answer: "\\(6\\)" },
      ],
      pyqExampleId: "d170ff4e-4129-4c25-b30d-5438c04c0c25",
      traps: [
        {
          title: "Bound and exact value",
          body: "The inequality gives a necessary limit on \\(r\\). An option saying \\(k\\) equals that limit is too strong.",
        },
        {
          title: "Negative root",
          body: "A length cannot be negative. Keep only the positive root of the quadratic in \\(r\\).",
        },
      ],
    },
  ],
};
