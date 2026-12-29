import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_LC_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity and Differentiability",
  title: "Continuity and Differentiability",
  oneLineDefinition:
    "Making a function continuous, finding points of discontinuity, and deciding where a function has a slope.",
  whyItMatters:
    "7 questions, 3 of them from 2025. A corner breaks differentiability and a jump breaks continuity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmlc-constants",
      name: "Continuity at a point",
      intuition:
        "A graph is continuous at a point if you can draw through it without lifting the pen. So three heights must agree: from the left, from the right, and at the point itself.",
      definition:
        "- Continuous at \\(a\\): left limit \\(=\\) right limit \\(=f(a)\\).\n" +
        "- With unknown constants, each equality gives one equation.\n" +
        "- \\(e^{1/x}\\to\\infty\\) as \\(x\\to0^+\\) and \\(e^{1/x}\\to0\\) as \\(x\\to0^-\\).\n" +
        "- For \\(\\dfrac{e^{1/x}-1}{e^{1/x}+1}\\) with \\(x\\to0^+\\), divide above and below by \\(e^{1/x}\\).",
      visualizationSlug: "diff-piecewise-join",
      formula: {
        label: "Continuity at x = a",
        latex: "\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x)",
      },
      authoredExample: {
        prompt: "\\(f(x)=px+1\\) for \\(x<2\\), \\(f(2)=9\\) and \\(f(x)=\\dfrac{q}{x-1}\\) for \\(x>2\\). \\(f\\) is continuous at 2. Find \\(p\\) and \\(q\\).",
        steps: [
          "Left: \\(2p+1=9\\).",
          "Right: \\(\\dfrac{q}{1}=9\\).",
        ],
        answer: "\\(p=4\\), \\(q=9\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\lim_{x\\to0^-}\\dfrac{3}{2+e^{1/x}}\\).",
        steps: [
          "\\(\\dfrac1x\\to-\\infty\\), so \\(e^{1/x}\\to0\\).",
        ],
        answer: "\\(\\dfrac32\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=\\dfrac{\\sin4x}{x}\\), \\(f(0)=k\\), continuous at 0. \\(k\\)?", answer: "4" },
        { prompt: "\\(f(x)=\\dfrac{x^2-9}{x-3}\\), \\(f(3)=k\\), continuous. \\(k\\)?", answer: "6" },
        { prompt: "\\(\\lim_{x\\to0^+}e^{-1/x}\\)?", answer: "0" },
        { prompt: "\\(f(x)=kx\\) for \\(x\\le1\\), \\(5\\) for \\(x>1\\), continuous. \\(k\\)?", answer: "5" },
      ],
      pyqExampleId: "5761121e-eaf0-49a1-833c-9dbc12dbc566",
      traps: [
        {
          title: "0 in the middle is not enough",
          body: "The two one-sided limits are 1 and \\(-1\\). The value \\(f(0)=0\\) lies between them, and it still leaves a jump.",
        },
        {
          title: "Not continuous, so not differentiable",
          body: "A function with a jump at a point has no derivative there. So \"differentiable but not continuous\" can never be true.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmlc-points",
      name: "Points of discontinuity",
      intuition:
        "A fraction breaks where its denominator is 0. In a composite function there are two dangers: the inner function may break, and the inner output may be a number that breaks the outer function.",
      definition:
        "- Quotient: all zeros of the denominator.\n" +
        "- \\(\\tan x\\) and \\(\\sec x\\): odd multiples of \\(\\dfrac\\pi2\\). \\(\\cot x\\) and \\(\\operatorname{cosec}x\\): multiples of \\(\\pi\\).\n" +
        "- \\(f(g(x))\\): points where \\(g\\) breaks, and points where \\(g(x)\\) hits a bad value of \\(f\\).\n" +
        "- Do not lose the first kind when you simplify.",
      visualizationSlug: "lim-discontinuity-types",
      formula: {
        label: "Where cot x breaks",
        latex: "\\cot x=\\dfrac{\\cos x}{\\sin x},\\quad x\\ne n\\pi",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{1}{x-3}\\). Find all points where \\(f(f(x))\\) is discontinuous.",
        steps: [
          "Inner function: \\(x=3\\).",
          "Outer: \\(\\dfrac{1}{x-3}=3\\) gives \\(x=\\dfrac{10}{3}\\).",
        ],
        answer: "\\(x=3\\) and \\(x=\\dfrac{10}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Where is \\(\\dfrac{x+1}{x^2-5x+6}\\) discontinuous?",
        steps: [
          "\\((x-2)(x-3)=0\\).",
        ],
        answer: "\\(x=2\\) and \\(x=3\\)",
      },
      practiceSet: [
        { prompt: "Is \\(x^3-2x\\) continuous on \\(R\\)?", answer: "Yes" },
        { prompt: "Where is \\(\\tan x\\) discontinuous in \\((0,\\pi)\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "Where is \\(\\dfrac{1}{x^2+4}\\) discontinuous?", answer: "Nowhere" },
        { prompt: "Is \\([x]\\) continuous at 5?", answer: "No" },
      ],
      pyqExampleId: "45515f13-0745-4c23-9b72-0d81c426efd5",
      traps: [
        {
          title: "Two bad points, one option",
          body: "For \\(\\dfrac{1}{x+2}\\) taken twice, both \\(x=-2\\) and \\(x=-\\dfrac52\\) are bad. Only the second was printed, so mark it.",
        },
        {
          title: "A part or the whole set",
          body: "\\(\\cot x\\) breaks at every multiple of \\(\\pi\\). The set \\(\\{2n\\pi\\}\\) contains only half of them. KEA accepted both options, but in your own work use \\(n\\pi\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmlc-slope",
      name: "Corners, jumps and differentiability",
      intuition:
        "A derivative is a slope. At a corner the slope from the left and the slope from the right are different, so there is no single slope. That is why \\(|x|\\) has no derivative at 0 although it is continuous.",
      definition:
        "- Differentiable at \\(a\\): continuous at \\(a\\), and left derivative \\(=\\) right derivative.\n" +
        "- \\(|g(x)|\\) has a corner where \\(g=0\\) and \\(g'\\ne0\\).\n" +
        "- \\(x|x|\\) is smooth at 0: its slope is \\(2|x|\\).\n" +
        "- \\(|x-p|+|x-q|\\) with \\(p<q\\) is the constant \\(q-p\\) between \\(p\\) and \\(q\\).\n" +
        "- \\(x+[x]\\) rises everywhere but jumps at each integer.",
      visualizationSlug: "diff-modulus-corner",
      formula: {
        label: "Two conditions at a join",
        latex: "f(a^-)=f(a^+),\\qquad f'(a^-)=f'(a^+)",
      },
      authoredExample: {
        prompt: "\\(f(x)=x^2+px\\) for \\(x<1\\) and \\(f(x)=3x+q\\) for \\(x\\ge1\\) is differentiable at 1. Find \\(p\\) and \\(q\\).",
        steps: [
          "Slopes: \\(2+p=3\\), so \\(p=1\\).",
          "Heights: \\(1+p=3+q\\).",
        ],
        answer: "\\(p=1\\), \\(q=-1\\)",
      },
      selfCheckExample: {
        prompt: "Where is \\(|x^2-4|\\) not differentiable?",
        steps: [
          "\\(x^2-4=0\\) at \\(x=\\pm2\\), and the slope there is not 0.",
        ],
        answer: "\\(x=\\pm2\\)",
      },
      practiceSet: [
        { prompt: "Is \\(|x-5|\\) continuous at 5?", answer: "Yes" },
        { prompt: "Is \\(|x-5|\\) differentiable at 5?", answer: "No" },
        { prompt: "\\(|x-2|+|x+3|\\) for \\(-3<x<2\\)?", answer: "5" },
        { prompt: "Corners of \\(|\\sin x|\\)?", answer: "\\(x=n\\pi\\)" },
      ],
      pyqExampleId: "a6984ec0-e8bb-4f39-895e-dea43b35c789",
      traps: [
        {
          title: "Both conditions",
          body: "Equal slopes alone are not enough. In the 2025 question continuity gave \\(b=1\\), and only then did the slopes give \\(a=-3\\).",
        },
        {
          title: "Matching by removal",
          body: "In the list question, one function fits several properties. Start with the ones that fit only one: \\(\\sqrt{|x|}\\) is not differentiable at 0, and that leaves a single option.",
        },
      ],
    },
  ],
};
