import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_AD_EXTREMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima and Minima",
  title: "Maxima and Minima",
  oneLineDefinition:
    "Finding greatest and least values with the derivative, including shapes with a fixed boundary.",
  whyItMatters:
    "5 questions, 3 of them EASY. A fixed sum of two parts often settles the answer at once.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmad-test",
      name: "Derivative tests for turning points",
      intuition:
        "At a turning point the graph is flat for an instant. The change of sign tells a peak from a valley.",
      definition:
        "- **Critical point**: \\(f'(x)=0\\) or \\(f'\\) does not exist.\n" +
        "- **Maximum**: \\(f'\\) changes from plus to minus, or \\(f''<0\\).\n" +
        "- **Minimum**: \\(f'\\) changes from minus to plus, or \\(f''>0\\).\n" +
        "- **Cubic** with positive leading term: the smaller root of \\(f'\\) is the maximum.\n" +
        "- **Both roots positive**: discriminant \\(>0\\), sum \\(>0\\), product \\(>0\\).",
      visualizationSlug: "aod-extrema-curve",
      formula: {
        label: "Second derivative test",
        latex: "f'(c)=0,\\ f''(c)<0\\ \\Rightarrow\\ \\text{max}",
      },
      authoredExample: {
        prompt: "Find the point of local maximum of \\(x^3-9x^2+24x\\).",
        steps: [
          "\\(f'=3(x-2)(x-4)\\).",
          "The sign goes plus to minus at the smaller root.",
        ],
        answer: "\\(x=2\\)",
      },
      selfCheckExample: {
        prompt: "Find the local maximum value of \\(x^2e^{-x}\\).",
        steps: [
          "\\(f'=x(2-x)e^{-x}\\).",
          "The maximum is at \\(x=2\\).",
        ],
        answer: "\\(\\dfrac{4}{e^2}\\)",
      },
      practiceSet: [
        { prompt: "Maximum of \\(4x-x^2\\)?", answer: "\\(4\\)" },
        { prompt: "Minimum of \\(x+\\dfrac1x\\) for \\(x>0\\)?", answer: "\\(2\\)" },
        { prompt: "Critical points of \\(x^3-12x\\)?", answer: "\\(x=\\pm2\\)" },
        { prompt: "Where is \\(\\dfrac{\\ln x}{x}\\) largest?", answer: "\\(x=e\\)" },
      ],
      pyqExampleId: "bf987783-7bc6-429f-b397-52361e8e1c7b",
      traps: [
        {
          title: "Value or point",
          body: "A question may ask where the maximum occurs, or what the maximum is. Read it again before marking.",
        },
        {
          title: "Sign of a product factor",
          body: "In a product with an exponential, the exponential is always positive. Only the other factor decides the sign.",
        },
        {
          title: "Root conditions missed",
          body: "For a positive turning point, a sum condition alone is not enough. Check the discriminant and the product too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmad-shape",
      name: "Largest area under a fixed limit",
      intuition:
        "Write the area with one variable or one angle. When two positive parts have a fixed sum, their product is largest when they are equal.",
      definition:
        "- **Fixed sum** \\(u+v=S\\): \\(uv\\) is largest at \\(u=v=\\dfrac S2\\).\n" +
        "- **Angle method**: corner \\((a\\cos\\theta,b\\sin\\theta)\\) gives area \\(4ab\\sin\\theta\\cos\\theta\\).\n" +
        "- **Circle**: the diagonal of an inscribed rectangle is the diameter.\n" +
        "- **Semicircle ends** of width \\(d\\) have total length \\(\\pi d\\).\n" +
        "- Read which region must be largest.",
      formula: {
        label: "Equal parts give the largest product",
        latex: "uv\\le\\left(\\dfrac{u+v}{2}\\right)^2",
      },
      authoredExample: {
        prompt: "A field beside a river is fenced on three sides with \\(100\\) m of fence. Find the largest area.",
        steps: [
          "\\(2x+y=100\\), area \\(=xy\\).",
          "Product of \\(2x\\) and \\(y\\) is largest when both are \\(50\\).",
        ],
        answer: "\\(25\\times50=1250\\) m²",
      },
      selfCheckExample: {
        prompt: "Find the largest rectangle area inside a circle of radius \\(5\\).",
        steps: [
          "Sides \\(10\\cos\\theta,\\ 10\\sin\\theta\\).",
          "Area \\(=50\\sin2\\theta\\).",
        ],
        answer: "\\(50\\)",
      },
      practiceSet: [
        { prompt: "Sum \\(20\\). Largest product?", answer: "\\(100\\)" },
        { prompt: "\\(x+2y=12\\), both positive. Largest \\(xy\\)?", answer: "\\(18\\)" },
        { prompt: "Largest rectangle in an ellipse with semi-axes \\(3\\) and \\(2\\)?", answer: "\\(12\\)" },
        { prompt: "Hypotenuse \\(10\\). Largest area of the right triangle?", answer: "\\(25\\)" },
      ],
      pyqExampleId: "242bbed0-32fd-426d-93bc-74d964c9aa3e",
      traps: [
        {
          title: "Which area",
          body: "A running track question may ask for the largest rectangle, not the largest total field. These give different shapes.",
        },
        {
          title: "Radius and diameter",
          body: "Check whether the given length is a radius or a diameter. The area changes by a factor of four.",
        },
      ],
    },
  ],
};
