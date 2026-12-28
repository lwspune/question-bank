import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DF_LIMIT_NOTE: SubtopicNote = {
  subtopicName: "Derivative as a Limit and Differentiability",
  title: "Derivative as a Limit and Differentiability",
  oneLineDefinition:
    "Reading a limit as a derivative, and testing whether two pieces of a function join smoothly.",
  whyItMatters:
    "8 questions, 4 of them in 2026. The limit questions need no limit rules at all once you see that they define a derivative.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdf-definition",
      name: "A limit that is really a derivative",
      intuition:
        "\\(\\dfrac{f(a+h)-f(a)}{h}\\) is the slope of a short chord. As \\(h\\) goes to 0 it becomes the slope of the curve, \\(f'(a)\\). So the question only wants \\(f'(a)\\), perhaps multiplied by a number.",
      definition:
        "- \\(\\lim_{h\\to0}\\dfrac{f(a+h)-f(a)}{h}=\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}=f'(a)\\).\n" +
        "- \\(\\lim_{h\\to0}\\dfrac{f(a+kh)-f(a)}{h}=k\\,f'(a)\\).\n" +
        "- \\(\\lim_{h\\to0}\\dfrac{f(a+h)-f(a-h)}{h}=2f'(a)\\).",
      visualizationSlug: "diff-tangent-slope",
      formula: {
        label: "Definition with a multiplier",
        latex: "\\lim_{h\\to0}\\dfrac{f(a+kh)-f(a)}{h}=k\\,f'(a)",
      },
      authoredExample: {
        prompt: "\\(f'(3)=\\dfrac27\\). Find \\(\\lim_{h\\to0}\\dfrac{f(3+14h)-f(3)}{h}\\).",
        steps: [
          "The step is \\(14h\\) but the denominator is \\(h\\), so \\(k=14\\).",
          "The limit is \\(14f'(3)=14\\times\\dfrac27\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=\\sqrt{x^2+5}\\). Find \\(\\lim_{x\\to2}\\dfrac{f(x)-f(2)}{x-2}\\).",
        steps: [
          "The limit is \\(f'(2)\\).",
          "\\(f'(x)=\\dfrac{x}{\\sqrt{x^2+5}}\\).",
        ],
        answer: "\\(\\dfrac23\\)",
      },
      practiceSet: [
        { prompt: "\\(f'(4)=3\\). \\(\\lim_{h\\to0}\\dfrac{f(4-h)-f(4)}{h}\\)?", answer: "\\(-3\\)", method: "\\(k=-1\\)" },
        { prompt: "\\(f'(1)=5\\). \\(\\lim_{h\\to0}\\dfrac{f(1+h)-f(1-h)}{h}\\)?", answer: "10" },
        { prompt: "\\(\\lim_{h\\to0}\\dfrac{\\sin\\left(\\dfrac{\\pi}{3}+h\\right)-\\sin\\dfrac{\\pi}{3}}{h}\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{e^{2x}-1}{x}\\)?", answer: "2" },
      ],
      pyqExampleId: "36ac3e67-4e61-4b6b-9805-cd0ca6216f1b",
      traps: [
        {
          title: "Compare the step with the denominator",
          body: "In \\(\\dfrac{f(3+14h)-f(3)}{h}\\) the step is 14 times the denominator. Writing \\(f'(3)\\) alone loses that factor.",
        },
        {
          title: "Do not rationalise by hand",
          body: "For \\(\\dfrac{f(x)-f(1)}{x-1}\\) with a root in \\(f\\), differentiating takes one line. Multiplying by the conjugate reaches the same answer slowly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-smooth",
      name: "Differentiable at a join or a corner",
      intuition:
        "A graph is differentiable where it has one clear tangent. At a join the two pieces must meet, and they must arrive with the same slope. A modulus makes a corner where its inside is zero.",
      definition:
        "- At a join \\(x=a\\): equal values (continuous) **and** equal derivatives.\n" +
        "- \\(|x-a|\\) is not differentiable at \\(x=a\\). It is differentiable everywhere else.\n" +
        "- \\([x]\\) jumps at every integer, so it is not differentiable there.\n" +
        "- \\(x|x|\\) is differentiable everywhere, and its derivative is \\(2|x|\\).",
      visualizationSlug: "diff-piecewise-join",
      authoredExample: {
        prompt: "\\(f(x)=ax^2+1\\) for \\(x<2\\) and \\(f(x)=bx-3\\) for \\(x\\ge2\\). \\(f\\) is differentiable at 2. Find \\(a\\) and \\(b\\).",
        steps: [
          "Equal derivatives: \\(4a=b\\).",
          "Equal values: \\(4a+1=2b-3\\).",
          "Put \\(4a=b\\): \\(b+1=2b-3\\), so \\(b=4\\).",
        ],
        answer: "\\(a=1\\), \\(b=4\\)",
      },
      selfCheckExample: {
        prompt: "Where is \\(|x+1|+|x-4|\\) not differentiable?",
        steps: [
          "Each modulus has a corner where its inside is zero.",
        ],
        answer: "At \\(x=-1\\) and \\(x=4\\)",
      },
      practiceSet: [
        { prompt: "Where is \\(7-|x+2|\\) not differentiable?", answer: "\\(x=-2\\)" },
        { prompt: "Is \\([x]\\) differentiable at \\(x=2.5\\)?", answer: "Yes, with derivative 0" },
        { prompt: "Is \\(\\sqrt{|x|}\\) differentiable at 0?", answer: "No" },
        { prompt: "Derivative of \\(x|x|\\) at 0?", answer: "0" },
      ],
      pyqExampleId: "5432c523-5bba-4a5d-9ec4-4d505a61047a",
      traps: [
        {
          title: "Two conditions, two equations",
          body: "Equal slopes alone do not fix both constants. Use the values as well, because a function that jumps is not differentiable.",
        },
        {
          title: "Read what is asked",
          body: "Both 2026 questions here ask which statement is not true. Mark each option true or false as you go, and stop at the false one.",
        },
      ],
    },
  ],
};
