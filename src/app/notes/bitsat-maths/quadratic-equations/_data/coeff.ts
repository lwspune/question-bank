import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_QE_COEFF_NOTE: SubtopicNote = {
  subtopicName: "Roots and Coefficients",
  title: "Roots and Coefficients",
  oneLineDefinition:
    "Using the sum and product of roots without solving the equation.",
  whyItMatters:
    "5 questions, 2 of them EASY. The coefficients already carry everything that is asked.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmqe-sumprod",
      name: "Sum and product of roots",
      intuition:
        "A quadratic with roots \\(\\alpha,\\beta\\) is \\((x-\\alpha)(x-\\beta)\\). Its coefficients are the sum and the product.",
      definition:
        "- **Sum** \\(\\alpha+\\beta=-\\dfrac ba\\).\n" +
        "- **Product** \\(\\alpha\\beta=\\dfrac ca\\).\n" +
        "- **Value at a point**: \\(f(k)=a(k-\\alpha)(k-\\beta)\\).\n" +
        "- Two equations: write one pair of linear relations in \\(\\alpha,\\beta\\), solve, then use the product.\n" +
        "- \\(\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta\\).",
      formula: {
        label: "Sum and product",
        latex: "\\alpha+\\beta=-\\dfrac{b}{a},\\quad\\alpha\\beta=\\dfrac{c}{a}",
      },
      authoredExample: {
        prompt: "One root of \\(x^2-6x+c=0\\) is twice the other. Find \\(c\\).",
        steps: [
          "\\(\\alpha+2\\alpha=6\\), so \\(\\alpha=2\\).",
          "\\(c=\\alpha\\cdot2\\alpha\\).",
        ],
        answer: "\\(c=8\\)",
      },
      selfCheckExample: {
        prompt: "For \\(x^2-5x+3=0\\), find \\(\\alpha^2+\\beta^2\\).",
        steps: [
          "\\(25-2\\times3\\).",
        ],
        answer: "\\(19\\)",
      },
      practiceSet: [
        { prompt: "Sum of roots of \\(3x^2-12x+1=0\\)?", answer: "\\(4\\)" },
        { prompt: "Product of roots of \\(2x^2+x-7=0\\)?", answer: "\\(-\\dfrac72\\)" },
        { prompt: "Roots \\(\\alpha,\\beta\\) of \\(x^2+px+1=0\\). \\((2-\\alpha)(2-\\beta)\\)?", answer: "\\(5+2p\\)" },
        { prompt: "\\(\\dfrac1\\alpha+\\dfrac1\\beta\\) in terms of sum \\(S\\) and product \\(P\\)?", answer: "\\(\\dfrac SP\\)" },
      ],
      pyqExampleId: "ace80f47-ed24-4624-bf9e-b595ebab94ef",
      traps: [
        {
          title: "Sign of the sum",
          body: "The sum is \\(-\\dfrac ba\\). For \\(x^2-px+r=0\\) it equals \\(+p\\).",
        },
        {
          title: "Order inside a bracket",
          body: "Solve the two relations carefully. Swapping \\(p\\) and \\(q\\) gives an option that looks almost right.",
        },
        {
          title: "Use f(k)",
          body: "Products like \\((k-\\alpha)(k-\\beta)\\) are just \\(f(k)\\) for a monic quadratic. Do not expand them by force.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmqe-newroots",
      name: "Equation with changed roots",
      intuition:
        "If each new root is a simple function of an old root, undo that function and substitute into the old equation.",
      definition:
        "- **Roots** \\(\\alpha+k\\): replace \\(x\\) by \\(x-k\\).\n" +
        "- **Roots** \\(k\\alpha\\): replace \\(x\\) by \\(\\dfrac xk\\).\n" +
        "- **Roots** \\(-\\alpha\\): replace \\(x\\) by \\(-x\\).\n" +
        "- **Roots** \\(\\dfrac1\\alpha\\): the coefficients appear in reverse order.\n" +
        "- With known roots: \\(x^2-(\\text{sum})x+\\text{product}=0\\).",
      formula: {
        label: "Equation from its roots",
        latex: "x^2-(\\alpha+\\beta)x+\\alpha\\beta=0",
      },
      authoredExample: {
        prompt: "\\(\\alpha,\\beta\\) are roots of \\(x^2-4x+1=0\\). Find the equation with roots \\(\\alpha+2,\\beta+2\\).",
        steps: [
          "Replace \\(x\\) by \\(x-2\\).",
          "\\((x-2)^2-4(x-2)+1=0\\).",
        ],
        answer: "\\(x^2-8x+13=0\\)",
      },
      selfCheckExample: {
        prompt: "Find the equation whose roots are the reciprocals of those of \\(2x^2-3x+5=0\\).",
        steps: [
          "Reverse the coefficients.",
        ],
        answer: "\\(5x^2-3x+2=0\\)",
      },
      practiceSet: [
        { prompt: "Roots are negatives of those of \\(x^2-7x+10=0\\)?", answer: "\\(x^2+7x+10=0\\)" },
        { prompt: "Roots are double those of \\(x^2-3x+2=0\\)?", answer: "\\(x^2-6x+8=0\\)" },
        { prompt: "Equation with roots \\(3\\) and \\(-2\\)?", answer: "\\(x^2-x-6=0\\)" },
        { prompt: "Squares of the roots of \\(x^2-3x+2=0\\)?", answer: "\\(x^2-5x+4=0\\)" },
      ],
      pyqExampleId: "5c0e1a38-6579-4a5a-b8e9-740764f78fd7",
      traps: [
        {
          title: "Direction of the shift",
          body: "To raise the roots by \\(k\\) you replace \\(x\\) with \\(x-k\\), not \\(x+k\\).",
        },
        {
          title: "Sign of the middle term",
          body: "Taking reciprocals reverses the order of the coefficients. It does not change their signs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmqe-expr",
      name: "Writing the other root through one root",
      intuition:
        "A root satisfies its own equation, so any high power of it can be brought down to first degree.",
      definition:
        "- Other root: \\(\\beta=(\\text{sum})-\\alpha\\).\n" +
        "- Reduce powers with the equation: \\(\\alpha^2\\) becomes a linear expression in \\(\\alpha\\).\n" +
        "- Multiply by \\(\\alpha\\) and reduce again for \\(\\alpha^3\\).\n" +
        "- Compare each option with \\(\\beta\\) after reducing.\n" +
        "- If the roots are easy to find, put the number in each option.",
      formula: {
        label: "Other root",
        latex: "\\beta=-\\dfrac ba-\\alpha",
      },
      authoredExample: {
        prompt: "\\(\\alpha\\) is a root of \\(x^2+x-1=0\\). Show that the other root is \\(\\alpha^2-2\\).",
        steps: [
          "\\(\\alpha^2=1-\\alpha\\).",
          "So \\(\\alpha^2-2=-1-\\alpha\\), which is the sum minus \\(\\alpha\\).",
        ],
        answer: "It is \\(-1-\\alpha\\), the other root.",
      },
      selfCheckExample: {
        prompt: "\\(\\alpha\\) is a root of \\(x^2-3x+1=0\\). Write \\(\\alpha^3\\) in first degree.",
        steps: [
          "\\(\\alpha^2=3\\alpha-1\\).",
          "\\(\\alpha^3=3\\alpha^2-\\alpha\\).",
        ],
        answer: "\\(8\\alpha-3\\)",
      },
      practiceSet: [
        { prompt: "\\(\\alpha^2\\) if \\(\\alpha^2-\\alpha-1=0\\)?", answer: "\\(\\alpha+1\\)" },
        { prompt: "Other root of \\(x^2-5x+k=0\\) if one is \\(\\alpha\\)?", answer: "\\(5-\\alpha\\)" },
        { prompt: "\\(\\alpha^2\\) if \\(\\alpha^2+3\\alpha+1=0\\)?", answer: "\\(-3\\alpha-1\\)" },
        { prompt: "Other root of \\(x^2+7x+c=0\\)?", answer: "\\(-7-\\alpha\\)" },
      ],
      pyqExampleId: "5b79234a-d026-40b8-b126-eb00c18d5ad3",
      traps: [
        {
          title: "Test before matching",
          body: "Options look alike. Reduce each to first degree and compare with the sum minus \\(\\alpha\\).",
        },
        {
          title: "Which root is given",
          body: "A condition such as \\(\\alpha<1\\) fixes which root you hold. Use it before testing numbers.",
        },
      ],
    },
  ],
};
