import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_CN_ARGAND_NOTE: SubtopicNote = {
  subtopicName: "Argument, Locus and Roots of Unity",
  title: "Argument, Locus and Roots of Unity",
  oneLineDefinition:
    "Polar form, points and curves in the Argand plane, and the roots of unity.",
  whyItMatters:
    "6 questions, 3 of them EASY. Think of each number as a point with a distance and an angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmcn-polar",
      name: "Polar form and argument",
      intuition:
        "In a quotient the lengths divide and the angles subtract. So polar form makes division easy.",
      definition:
        "- \\(z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}\\)\n" +
        "- **Principal argument** lies in \\((-\\pi,\\pi]\\).\n" +
        "- Find the quadrant before you write the angle.\n" +
        "- \\(\\dfrac{w}{\\bar w}\\) has modulus \\(1\\) and argument \\(2\\arg w\\).\n" +
        "- \\(\\dfrac{1+\\cos\\beta+i\\sin\\beta}{1+\\cos\\beta-i\\sin\\beta}=e^{i\\beta}\\)\n" +
        "- \\(e^{i\\phi}\\) is purely imaginary when \\(\\cos\\phi=0\\).",
      visualizationSlug: "cn-argand-plane",
      formula: {
        label: "De Moivre's theorem",
        latex: "(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta",
      },
      authoredExample: {
        prompt: "Find the modulus and argument of \\(\\dfrac{\\sqrt3+i}{\\sqrt3-i}\\).",
        steps: [
          "Top has angle \\(\\dfrac\\pi6\\), bottom \\(-\\dfrac\\pi6\\).",
          "Both have length \\(2\\).",
        ],
        answer: "\\(1\\) and \\(\\dfrac\\pi3\\)",
      },
      selfCheckExample: {
        prompt: "Find the least positive \\(n\\) with \\(\\left(\\dfrac{1+i}{1-i}\\right)^n=1\\).",
        steps: [
          "The base is \\(i\\).",
        ],
        answer: "\\(n=4\\)",
      },
      practiceSet: [
        { prompt: "Argument of \\(-1-i\\)?", answer: "\\(-\\dfrac{3\\pi}{4}\\)" },
        { prompt: "Argument of \\(-\\sqrt3+i\\)?", answer: "\\(\\dfrac{5\\pi}{6}\\)" },
        { prompt: "\\(\\left|\\dfrac{3+4i}{5i}\\right|\\)?", answer: "\\(1\\)" },
        { prompt: "Change sine and cosine: \\(\\sin\\alpha+i\\cos\\alpha\\) in polar form?", answer: "\\(e^{i(\\pi/2-\\alpha)}\\)" },
      ],
      pyqExampleId: "40f051e2-7fea-4908-aa13-2bc0a4749159",
      traps: [
        {
          title: "Subtracting a negative angle",
          body: "In a quotient the bottom angle is subtracted. If it is negative, the angles add.",
        },
        {
          title: "Sine first",
          body: "\\(\\sin x+i\\cos x\\) is not \\(e^{ix}\\). Turn it into cosine plus \\(i\\) sine of \\(\\dfrac\\pi2-x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmcn-locus",
      name: "Points and curves in the plane",
      intuition:
        "The number \\(x+iy\\) is the point \\((x,y)\\). Questions on complex numbers then become coordinate geometry.",
      definition:
        "- \\(|z_1-z_2|\\) is the distance between two points.\n" +
        "- \\(|z-a|=r\\) is a circle.\n" +
        "- \\(\\arg z=\\theta\\) is a ray from the origin. \\(\\arg z=\\pi\\) is the negative real axis.\n" +
        "- **Collinear**: equal slopes.\n" +
        "- To trace \\(z=w-\\dfrac1w\\) with \\(|w|\\) fixed, put \\(w\\) in polar form and read \\(x\\) and \\(y\\).",
      visualizationSlug: "cet-modulus-circle",
      formula: {
        label: "Distance between two points",
        latex: "|z_1-z_2|=\\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}",
      },
      authoredExample: {
        prompt: "What figure do \\(0,\\ 3,\\ 4i\\) form, and what is its area?",
        steps: [
          "The sides along the axes are \\(3\\) and \\(4\\).",
        ],
        answer: "A right triangle of area \\(6\\)",
      },
      selfCheckExample: {
        prompt: "Are \\(2,\\ 1+i,\\ 2i\\) on one line?",
        steps: [
          "Slopes from the first point are both \\(-1\\).",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Centre and radius of \\(|z-2|=3\\)?", answer: "\\((2,0)\\), \\(3\\)" },
        { prompt: "Locus \\(|z-1|=|z+1|\\)?", answer: "The imaginary axis" },
        { prompt: "Distance from \\(1+i\\) to \\(4+5i\\)?", answer: "\\(5\\)" },
        { prompt: "Points with \\(\\arg z=\\dfrac\\pi2\\)?", answer: "Positive imaginary axis" },
      ],
      pyqExampleId: "e3876481-dfd4-48b2-a452-fbde0f336021",
      traps: [
        {
          title: "Length from a negative number",
          body: "A point on the negative real axis is \\(-t\\), and its modulus is \\(t\\), a positive value.",
        },
        {
          title: "Guessing the shape",
          body: "Do not judge a figure from the look of the numbers. Compare slopes or side lengths.",
        },
        {
          title: "Which part is which",
          body: "The real part is the \\(x\\) coordinate. A number such as \\(ai\\) lies on the \\(y\\) axis, not the \\(x\\) axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmcn-unity",
      name: "Roots of unity",
      intuition:
        "The \\(n\\)th roots of unity are \\(n\\) equally spaced points on the unit circle.",
      definition:
        "- Roots: \\(e^{2\\pi ik/n}\\), \\(k=0,1,\\dots,n-1\\).\n" +
        "- Angle between two of them: \\(\\dfrac{2\\pi m}n\\) for a whole number \\(m\\).\n" +
        "- Their sum is \\(0\\) for \\(n>1\\).\n" +
        "- To get a given angle, set \\(\\dfrac{2\\pi m}n\\) equal to it and solve for \\(n\\).",
      visualizationSlug: "cn-cube-roots-circle",
      formula: {
        label: "The roots",
        latex: "z_k=e^{2\\pi ik/n}",
      },
      authoredExample: {
        prompt: "For which \\(n\\) do two \\(n\\)th roots of unity subtend \\(60^\\circ\\) at the origin?",
        steps: [
          "\\(\\dfrac{2\\pi m}n=\\dfrac\\pi3\\).",
          "So \\(n=6m\\).",
        ],
        answer: "Multiples of \\(6\\)",
      },
      selfCheckExample: {
        prompt: "Find the angle between neighbouring \\(8\\)th roots of unity.",
        steps: [
          "\\(\\dfrac{2\\pi}{8}\\).",
        ],
        answer: "\\(\\dfrac\\pi4\\)",
      },
      practiceSet: [
        { prompt: "Sum of the \\(5\\)th roots of unity?", answer: "\\(0\\)" },
        { prompt: "Product of the three cube roots of unity?", answer: "\\(1\\)" },
        { prompt: "The \\(4\\)th roots of unity?", answer: "\\(\\pm1,\\pm i\\)" },
        { prompt: "Do two cube roots subtend \\(120^\\circ\\)?", answer: "Yes" },
      ],
      pyqExampleId: "dbda48b3-7329-42e1-bb0b-d075575495d5",
      traps: [
        {
          title: "Multiple, not remainder",
          body: "Solving for \\(n\\) gives a multiple of one number. Forms with a remainder do not fit every \\(m\\).",
        },
        {
          title: "Any two roots",
          body: "The two roots need not be neighbours. Keep the whole number \\(m\\) in the angle.",
        },
      ],
    },
  ],
};
