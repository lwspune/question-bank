import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DE_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order, Degree and Formation",
  title: "Order, Degree and Formation",
  oneLineDefinition:
    "Reading order and degree, and building an equation by removing arbitrary constants.",
  whyItMatters:
    "10 questions, 4 from 2026. Clear roots and fractional powers before you read the degree.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemde-degree",
      name: "Order and degree",
      intuition:
        "The order tells how many times \\(y\\) was differentiated. The degree is the power of that highest derivative, after the equation is a polynomial in the derivatives.",
      definition:
        "- Order: the highest derivative present.\n" +
        "- Degree: remove roots and fractional or negative powers, then read the power of the highest derivative.\n" +
        "- With \\(\\sin y'\\), \\(e^{y'}\\) or \\(\\log y'\\) the degree is not defined. The order still is.\n" +
        "- For powers \\(\\dfrac13\\) and \\(\\dfrac12\\), raise both sides to the power 6.",
      formula: {
        label: "Clearing roots",
        latex: "P^{a/b}=Q^{c/d}\\ \\Rightarrow\\ P^{ad}=Q^{bc}",
      },
      authoredExample: {
        prompt: "Find the order and degree of \\(\\left(\\dfrac{d^3y}{dx^3}\\right)^{1/3}=\\left(1+\\dfrac{dy}{dx}\\right)^{1/2}\\).",
        steps: [
          "Raise to the power 6: \\(\\left(\\dfrac{d^3y}{dx^3}\\right)^2=\\left(1+\\dfrac{dy}{dx}\\right)^3\\).",
          "Highest derivative: third, with power 2.",
        ],
        answer: "Order 3, degree 2",
      },
      selfCheckExample: {
        prompt: "Find the order and degree of \\(\\dfrac{d^2y}{dx^2}=\\left(y+\\dfrac{dy}{dx}\\right)^{5/3}\\).",
        steps: [
          "Cube both sides: \\(\\left(\\dfrac{d^2y}{dx^2}\\right)^3=\\left(y+\\dfrac{dy}{dx}\\right)^5\\).",
        ],
        answer: "Order 2, degree 3",
      },
      practiceSet: [
        { prompt: "\\((y')^4+y=x\\)?", answer: "Order 1, degree 4" },
        { prompt: "\\(y''+(y')^3=0\\)?", answer: "Order 2, degree 1" },
        { prompt: "\\(y''=e^{y'}\\): degree?", answer: "Not defined" },
        { prompt: "\\(\\sqrt{y'}=x+y\\)?", answer: "Order 1, degree 1" },
      ],
      pyqExampleId: "999dfbb1-c274-49f3-a414-43e4ea872a09",
      traps: [
        {
          title: "The highest power is not the degree",
          body: "In \\(\\left(1+y''\\right)^4=\\left(y+(y')^5\\right)^5\\) the degree is 4, from \\(y''\\). The larger power belongs to \\(y'\\).",
        },
        {
          title: "The derivative on both sides",
          body: "\\((2y'-3x)(2y-xy')^3=1\\) has \\(y'\\) in each factor. The powers add: \\(1+3=4\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemde-constants",
      name: "Removing arbitrary constants",
      intuition:
        "Each independent constant needs one differentiation to remove it. So the order of the equation is the number of independent constants.",
      definition:
        "- Count the constants only after joining those that act as one: \\(c_1+c_2\\) is a single constant.\n" +
        "- \\(c\\,e^{x+k}=(ce^k)e^x\\) also has only one.\n" +
        "- For \\(y=Ae^{px}+Be^{qx}\\): \\(y''-(p+q)y'+pq\\,y=0\\).\n" +
        "- To test a solution, differentiate it and substitute.",
      visualizationSlug: "defeq-family-of-curves",
      formula: {
        label: "Two exponentials",
        latex: "y=Ae^{px}+Be^{qx}\\ \\Rightarrow\\ y''-(p+q)y'+pq\\,y=0",
      },
      authoredExample: {
        prompt: "Form the differential equation of \\(y=Ae^{2x}+Be^{3x}\\).",
        steps: [
          "\\(p+q=5\\) and \\(pq=6\\).",
        ],
        answer: "\\(y''-5y'+6y=0\\)",
      },
      selfCheckExample: {
        prompt: "What is the order of the equation obtained from \\(y=(a+b)e^{x+c}\\)?",
        steps: [
          "\\(y=(a+b)e^c\\cdot e^x=Ke^x\\): one constant.",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Order for all lines \\(y=mx+c\\)?", answer: "2" },
        { prompt: "\\(y=A\\cos3x+B\\sin3x\\) satisfies?", answer: "\\(y''+9y=0\\)" },
        { prompt: "\\(y=Cx^2\\) satisfies?", answer: "\\(xy'=2y\\)" },
        { prompt: "Order for circles with centre at the origin?", answer: "1" },
      ],
      pyqExampleId: "d3dca5c4-cfb1-412c-a4e6-20f659f2ca6f",
      traps: [
        {
          title: "Four letters, three constants",
          body: "\\((c_1+c_2)\\sin(x+c_3)-c_4e^x\\) has four letters but only three independent constants. KEAM asked this form in 2025, with 4 among the options.",
        },
        {
          title: "Signs of the exponents",
          body: "For \\(e^x\\) and \\(e^{-2x}\\): \\(p+q=-1\\) and \\(pq=-2\\). So the equation is \\(y''+y'-2y=0\\), with a plus in the middle.",
        },
      ],
    },
  ],
};
