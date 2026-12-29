import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_DE_FORM_NOTE: SubtopicNote = {
  subtopicName: "Order, Degree and Forming the Equation",
  title: "Order, Degree and Forming the Equation",
  oneLineDefinition:
    "Clearing roots before reading the degree, and turning a statement about a tangent into a differential equation.",
  whyItMatters:
    "6 questions, 4 of them EASY. The degree questions differ only in which root or fraction has to be cleared.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmde-order",
      name: "Order and degree",
      intuition:
        "The order tells which derivative is the highest. The degree tells the power of that highest derivative. The power can be read only after roots and fractional powers are gone, because they hide the true power.",
      definition:
        "- Order: the highest derivative present.\n" +
        "- Degree: the power of that highest derivative, after the equation is a polynomial in the derivatives.\n" +
        "- Clear a cube root by cubing, a square root by squaring.\n" +
        "- Powers of lower derivatives do not count.\n" +
        "- If a derivative is inside \\(\\sin\\), \\(e\\) or \\(\\log\\), the degree is not defined.",
      formula: {
        label: "Clear a fractional power",
        latex: "(\\cdots)^{p/q}=y''\\ \\Rightarrow\\ (\\cdots)^p=(y'')^q",
      },
      authoredExample: {
        prompt: "Find the order and degree of \\(\\left(1+y'^3\\right)^{3/4}=y''\\).",
        steps: [
          "Raise both sides to the power 4: \\(\\left(1+y'^3\\right)^3=(y'')^4\\).",
          "Highest derivative \\(y''\\), with power 4.",
        ],
        answer: "Order 2, degree 4",
      },
      selfCheckExample: {
        prompt: "Find the order and degree of \\(y''+\\sin(y')=x\\).",
        steps: [
          "The highest derivative is \\(y''\\).",
          "\\(y'\\) is inside a sine, so the equation is not a polynomial in the derivatives.",
        ],
        answer: "Order 2, degree not defined",
      },
      practiceSet: [
        { prompt: "Degree of \\((y')^3+y=x\\)?", answer: "3" },
        { prompt: "Order of \\(y'''+(y')^5=0\\)?", answer: "3" },
        { prompt: "Degree of \\(\\sqrt{y'}=x+y\\)?", answer: "1" },
        { prompt: "Degree of \\((y'')^3+(y')^4=0\\)?", answer: "3" },
      ],
      pyqExampleId: "bedbb20c-ce82-46b6-9df0-8755d3d994c2",
      traps: [
        {
          title: "Cubing a square",
          body: "In \\(\\left(1+y'^2+y''^2\\right)^3\\) the highest power of \\(y''\\) is \\(2\\times3=6\\). The options 2 and 3 use only one of the two numbers.",
        },
        {
          title: "Sum or product",
          body: "Order 2 and degree 3 give the sum 5. The product 6 was also printed. Read the last line of the question again.",
        },
        {
          title: "Squaring on both sides",
          body: "\\(2y'+(y'')^2=\\sqrt{y''-3}\\) becomes degree 4 after squaring, so the answer is \\(4+16=20\\). The option 8 comes from reading degree 2 too early.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmde-curve",
      name: "Curves from a tangent condition",
      intuition:
        "The slope of the tangent is \\(\\dfrac{dy}{dx}\\). So a sentence about the slope, or about where the tangent cuts the axes, is already a differential equation. Solving it gives the whole family of curves, and one point picks one curve.",
      definition:
        "- Slope of the tangent at \\((x,y)\\): \\(y'\\).\n" +
        "- Tangent cuts the \\(x\\)-axis at \\(x-\\dfrac{y}{y'}\\) and the \\(y\\)-axis at \\(y-xy'\\).\n" +
        "- Slope of the normal: \\(-\\dfrac1{y'}\\).\n" +
        "- \\(xy'=y\\) gives \\(y=cx\\); \\(xy'=-y\\) gives \\(xy=C\\).\n" +
        "- Put the given point into the solution to find the constant.",
      visualizationSlug: "cet-de-solution-family",
      formula: {
        label: "Intercepts of a tangent",
        latex: "X=x-\\dfrac{y}{y'},\\qquad Y=y-xy'",
      },
      authoredExample: {
        prompt: "At each point of a curve the slope is \\(\\dfrac{2y}{x}\\), and the curve passes through \\((1,3)\\). Find \\(y\\) when \\(x=4\\).",
        steps: [
          "\\(\\dfrac{dy}{y}=\\dfrac{2\\,dx}{x}\\), so \\(y=cx^2\\).",
          "\\((1,3)\\) gives \\(c=3\\).",
          "\\(y=3\\cdot16\\).",
        ],
        answer: "48",
      },
      selfCheckExample: {
        prompt: "Every normal of a curve passes through the origin, and the curve passes through \\((3,4)\\). Find the curve.",
        steps: [
          "Slope of the normal is \\(\\dfrac yx\\), so \\(y'=-\\dfrac xy\\).",
          "\\(y\\,dy=-x\\,dx\\) gives \\(x^2+y^2=C\\).",
        ],
        answer: "\\(x^2+y^2=25\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(yy'=x\\).", answer: "\\(y^2-x^2=C\\)" },
        { prompt: "Solve \\(xy'=-y\\).", answer: "\\(xy=C\\)" },
        { prompt: "\\(y\\)-intercept of the tangent at \\((x,y)\\)?", answer: "\\(y-xy'\\)" },
        { prompt: "Slope of the normal if \\(y'=2\\)?", answer: "\\(-\\dfrac12\\)" },
      ],
      pyqExampleId: "d929c28e-eeea-4e80-94f4-70b506b37214",
      traps: [
        {
          title: "Check a family with one curve",
          body: "Take \\(xy=4\\) and the point \\((1,4)\\). The slope is \\(-4\\) and the tangent meets the axes at 2 and 8, which are double 1 and 4. So \\(xy=C\\) is right without solving.",
        },
        {
          title: "All points of y = x",
          body: "The curve in the 2023 question is \\(y=x\\). So only a point with equal coordinates can be the answer.",
        },
      ],
    },
  ],
};
