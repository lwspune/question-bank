import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_QE_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature and Location of Roots",
  title: "Nature and Location of Roots",
  oneLineDefinition:
    "Signs of roots, position of a number between them, and equations turned into quadratics.",
  whyItMatters:
    "4 questions, 3 of them EASY. First ask whether the roots are real.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmqe-signs",
      name: "Signs of the roots",
      intuition:
        "Sum and product tell the signs, but only for roots that are real. Check the discriminant first.",
      definition:
        "- **Real roots**: \\(D=b^2-4ac\\ge0\\).\n" +
        "- **Both positive**: \\(D\\ge0\\), sum \\(>0\\), product \\(>0\\).\n" +
        "- **Both negative**: \\(D\\ge0\\), sum \\(<0\\), product \\(>0\\).\n" +
        "- **Opposite signs**: product \\(<0\\). Then \\(D>0\\) on its own.\n" +
        "- With \\(D<0\\) the roots are complex, with no sign.",
      visualizationSlug: "qe-discriminant-parabola",
      formula: {
        label: "Discriminant",
        latex: "D=b^2-4ac",
      },
      authoredExample: {
        prompt: "What are the signs of the roots of \\(x^2-7x+3=0\\)?",
        steps: [
          "\\(D=37>0\\).",
          "Sum \\(7>0\\), product \\(3>0\\).",
        ],
        answer: "Both positive",
      },
      selfCheckExample: {
        prompt: "For which real \\(k\\) are both roots of \\(x^2+kx+4=0\\) real and positive?",
        steps: [
          "\\(D=k^2-16\\ge0\\).",
          "Sum \\(-k>0\\).",
        ],
        answer: "\\(k\\le-4\\)",
      },
      practiceSet: [
        { prompt: "Signs of roots of \\(2x^2+3x-5=0\\)?", answer: "Opposite" },
        { prompt: "Signs of roots of \\(x^2+6x+8=0\\)?", answer: "Both negative" },
        { prompt: "Roots of \\(x^2+x+5=0\\) real?", answer: "No" },
        { prompt: "Product negative: can \\(D\\) be negative?", answer: "No" },
      ],
      pyqExampleId: "59a632ef-39b7-4ecd-9c73-866d4dd37ae2",
      traps: [
        {
          title: "Assuming real roots",
          body: "Positive coefficients do not promise negative roots. The roots may not be real at all.",
        },
        {
          title: "A negative constant",
          body: "When \\(c\\) has the opposite sign to \\(a\\), the roots are real and of opposite signs. No further test is needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmqe-between",
      name: "A number lying between the roots",
      intuition:
        "An upward parabola is below the axis only between its roots.",
      definition:
        "- For \\(a>0\\): \\(k\\) lies between the roots exactly when \\(f(k)<0\\).\n" +
        "- For any \\(a\\ne0\\): \\(af(k)<0\\).\n" +
        "- This one inequality also makes the roots real.\n" +
        "- **Both roots above** \\(k\\) needs \\(D\\ge0\\), \\(af(k)>0\\) and \\(-\\dfrac{b}{2a}>k\\).",
      visualizationSlug: "qe-roots-in-interval",
      formula: {
        label: "Between the roots",
        latex: "a\\,f(k)<0",
      },
      authoredExample: {
        prompt: "For which \\(a\\) does \\(2\\) lie between the roots of \\(x^2+(a-1)x-6=0\\)?",
        steps: [
          "\\(f(2)=4+2a-2-6\\).",
          "Set \\(2a-4<0\\).",
        ],
        answer: "\\(a<2\\)",
      },
      selfCheckExample: {
        prompt: "For which \\(a\\) does \\(1\\) lie between the roots of \\(x^2-2ax+5=0\\)?",
        steps: [
          "\\(f(1)=6-2a<0\\).",
        ],
        answer: "\\(a>3\\)",
      },
      practiceSet: [
        { prompt: "Is \\(0\\) between the roots of \\(x^2+4x-1=0\\)?", answer: "Yes, \\(f(0)<0\\)" },
        { prompt: "\\(f(1)\\) for \\(x^2-5x+6\\)?", answer: "\\(2\\), so \\(1\\) is not between" },
        { prompt: "Condition for \\(0\\) between roots of \\(x^2+bx+c=0\\)?", answer: "\\(c<0\\)" },
        { prompt: "Vertex of \\(x^2-8x+3\\)?", answer: "\\(x=4\\)" },
      ],
      pyqExampleId: "a5178bca-68b3-4b5b-934e-92570448d4d4",
      traps: [
        {
          title: "Extra discriminant condition",
          body: "Do not add a second interval from \\(D>0\\) by union. \\(f(k)<0\\) alone is enough.",
        },
        {
          title: "Sign of the inequality",
          body: "Solving a linear inequality keeps the direction when you divide by a positive number. Check with one value of \\(a\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmqe-substitute",
      name: "Equations turned into quadratics",
      intuition:
        "A repeated expression can be named \\(t\\). Solve for \\(t\\), apply its limits, then return to \\(x\\).",
      definition:
        "- Put \\(t\\) equal to the repeated part.\n" +
        "- \\(\\sqrt{g}=h\\) needs \\(h\\ge0\\) and \\(g=h^2\\).\n" +
        "- \\(|x|=c>0\\) gives two values of \\(x\\).\n" +
        "- A power such as \\(2^x\\) is always positive.\n" +
        "- Count solutions in \\(x\\), not in \\(t\\).",
      formula: {
        label: "Removing a square root",
        latex: "\\sqrt{g}=h\\iff g=h^2,\\ h\\ge0",
      },
      authoredExample: {
        prompt: "Solve \\(\\sqrt{x+7}=x+1\\).",
        steps: [
          "Square: \\(x^2+x-6=0\\), so \\(x=2\\) or \\(-3\\).",
          "Need \\(x+1\\ge0\\).",
        ],
        answer: "\\(x=2\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(4^x-6\\cdot2^x+8=0\\).",
        steps: [
          "\\(t=2^x\\): \\(t^2-6t+8=0\\).",
          "\\(t=2\\) or \\(4\\).",
        ],
        answer: "\\(x=1,2\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\sqrt{x}=x-2\\).", answer: "\\(4\\)" },
        { prompt: "Number of real roots of \\(|x|^2-5|x|+6=0\\)?", answer: "\\(4\\)" },
        { prompt: "Solve \\(\\sqrt{x-1}=-2\\).", answer: "No solution" },
        { prompt: "Solve \\(\\log_2 x=3\\).", answer: "\\(8\\)" },
      ],
      pyqExampleId: "ea7045af-2ff2-4bcd-84ee-a3113bd6318b",
      traps: [
        {
          title: "Extra root from squaring",
          body: "Squaring can add a false root. Test each value in the original equation.",
        },
        {
          title: "Counting t values",
          body: "One allowed value of \\(t\\) may give two values of \\(x\\).",
        },
      ],
    },
  ],
};
