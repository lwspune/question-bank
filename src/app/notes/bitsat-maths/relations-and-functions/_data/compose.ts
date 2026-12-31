import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_RF_COMPOSE_NOTE: SubtopicNote = {
  subtopicName: "Composite and Inverse Functions",
  title: "Composite and Inverse Functions",
  oneLineDefinition:
    "Putting one function inside another, finding the inner function and reversing a rule.",
  whyItMatters:
    "5 questions. Write the composite in full before you simplify.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmrf-compose",
      name: "Finding a composite",
      intuition:
        "Feed the whole output of one rule into the other, wherever \\(x\\) appears.",
      definition:
        "- \\((f\\circ g)(x)=f(g(x))\\)\n" +
        "- Replace **every** \\(x\\) in \\(f\\) by the expression.\n" +
        "- Multiply top and bottom by the inner denominator.\n" +
        "- Check with a simple number such as \\(x=2\\).",
      visualizationSlug: "composition-machine",
      formula: {
        label: "Composite function",
        latex: "(f\\circ g)(x)=f\\big(g(x)\\big)",
      },
      authoredExample: {
        prompt: "If \\(f(x)=\\dfrac{1}{1-x}\\), find \\(f(f(x))\\).",
        steps: [
          "\\(f(f(x))=\\dfrac{1}{1-\\dfrac{1}{1-x}}\\).",
          "Multiply by \\(1-x\\).",
        ],
        answer: "\\(\\dfrac{x-1}{x}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(f(x)=\\dfrac{x+1}{x-1}\\), find \\(f(f(x))\\).",
        steps: [
          "Top \\(\\dfrac{2x}{x-1}\\), bottom \\(\\dfrac{2}{x-1}\\).",
        ],
        answer: "\\(x\\)",
      },
      practiceSet: [
        { prompt: "\\(f=2x+1\\), \\(g=x^2\\). \\(f(g(x))\\)?", answer: "\\(2x^2+1\\)" },
        { prompt: "Same functions. \\(g(f(x))\\)?", answer: "\\((2x+1)^2\\)" },
        { prompt: "\\(f=\\dfrac1x\\). \\(f(f(x))\\)?", answer: "\\(x\\)" },
        { prompt: "\\(f=x+3\\). \\(f(f(x))\\)?", answer: "\\(x+6\\)" },
      ],
      pyqExampleId: "7255cb08-4e64-4e26-9740-136c40326bac",
      traps: [
        {
          title: "Squaring the function",
          body: "\\(f(f(x))\\) is not \\(f(x)\\) times \\(f(x)\\).",
        },
        {
          title: "Lost sign",
          body: "Simplify the top and bottom apart, then divide. A sign is easily lost in the numerator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmrf-inner",
      name: "Finding the inner function",
      intuition:
        "If the outer rule and the composite are known, the inner function is the unknown of an equation.",
      definition:
        "- Write \\(g(f(x))\\) with \\(f\\) as the unknown.\n" +
        "- Solve it like a quadratic in \\(f\\).\n" +
        "- The discriminant is usually a **perfect square**.\n" +
        "- Two roots give two possible functions. Pick the one among the options.",
      formula: {
        label: "Equation for the inner function",
        latex: "g\\big(f(x)\\big)=h(x)",
      },
      authoredExample: {
        prompt: "If \\(f(x)=x^2\\) and \\(f(g(x))=4x^2+4x+1\\), find \\(g(x)\\).",
        steps: [
          "\\(g^2=(2x+1)^2\\).",
        ],
        answer: "\\(\\pm(2x+1)\\)",
      },
      selfCheckExample: {
        prompt: "\\(g(x)=x^2+x\\) and \\(g(f(x))=x^2+3x+2\\). Find \\(f(x)\\).",
        steps: [
          "\\(f^2+f=(x+1)(x+2)\\).",
          "So \\(f=x+1\\) or \\(-x-2\\).",
        ],
        answer: "\\(x+1\\) or \\(-x-2\\)",
      },
      practiceSet: [
        { prompt: "\\(f(g)=g+5\\) and \\(f(g(x))=3x\\). \\(g(x)\\)?", answer: "\\(3x-5\\)" },
        { prompt: "\\(g^3=8x^3\\). \\(g(x)\\)?", answer: "\\(2x\\)" },
        { prompt: "\\(f(x)=2x\\) and \\(f(g(x))=x^2\\). \\(g(x)\\)?", answer: "\\(\\dfrac{x^2}{2}\\)" },
        { prompt: "\\((g-1)^2=x^2\\) has how many linear \\(g\\)?", answer: "Two" },
      ],
      pyqExampleId: "6139a9df-4b8f-4cf0-8d9f-d167908e6b65",
      traps: [
        {
          title: "Only one root",
          body: "A square gives a plus and a minus root. The listed answer may come from either.",
        },
        {
          title: "Factor on the left",
          body: "A constant in front of the composite must be moved to the right side before you solve.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmrf-inverse",
      name: "Inverse images and one-one intervals",
      intuition:
        "An inverse image collects every input that gives a value. An inverse function exists only if there is just one such input.",
      definition:
        "- \\(f^{-1}(k)\\) is the set of all \\(x\\) with \\(f(x)=k\\).\n" +
        "- **Bijective**: one-one and onto. Only then is \\(f^{-1}\\) a function.\n" +
        "- \\(\\sin u\\) is one-one for \\(u\\in\\left[-\\dfrac\\pi2,\\dfrac\\pi2\\right]\\).\n" +
        "- \\(p\\sin x+q\\cos x=R\\sin(x+\\theta)\\) with \\(\\tan\\theta=\\dfrac qp\\), \\(p>0\\).",
      visualizationSlug: "inverse-reflection-line",
      formula: {
        label: "Inverse image",
        latex: "f^{-1}(k)=\\{x:f(x)=k\\}",
      },
      authoredExample: {
        prompt: "Find an interval on which \\(\\sin x+\\sqrt3\\cos x\\) is one-one and takes its full range.",
        steps: [
          "It equals \\(2\\sin\\left(x+\\dfrac\\pi3\\right)\\).",
          "Set \\(x+\\dfrac\\pi3\\in\\left[-\\dfrac\\pi2,\\dfrac\\pi2\\right]\\).",
        ],
        answer: "\\(\\left[-\\dfrac{5\\pi}6,\\dfrac\\pi6\\right]\\)",
      },
      selfCheckExample: {
        prompt: "For \\(f(x)=x^2-4x+7\\), find \\(f^{-1}(7)\\).",
        steps: [
          "\\(x^2-4x=0\\).",
        ],
        answer: "\\(\\{0,4\\}\\)",
      },
      practiceSet: [
        { prompt: "Inverse of \\(3x-5\\)?", answer: "\\(\\dfrac{x+5}{3}\\)" },
        { prompt: "\\(f^{-1}(4)\\) for \\(x^2\\) on the reals?", answer: "\\(\\{-2,2\\}\\)" },
        { prompt: "\\(f^{-1}(-1)\\) for \\(x^2\\) on the reals?", answer: "Empty set" },
        { prompt: "Is \\(x^3\\) bijective on the reals?", answer: "Yes" },
      ],
      pyqExampleId: "7c61b016-bae1-40fd-ae07-0bbb89e37531",
      traps: [
        {
          title: "Expecting one value",
          body: "For a function that is not one-one, the inverse image can have two or more members.",
        },
        {
          title: "Direction of the shift",
          body: "If \\(x+\\theta\\) lies in an interval, subtract \\(\\theta\\) from both ends to get \\(x\\).",
        },
      ],
    },
  ],
};
