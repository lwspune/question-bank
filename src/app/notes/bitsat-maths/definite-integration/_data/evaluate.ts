import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_DI_EVALUATE_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Definite Integrals",
  title: "Evaluating Definite Integrals",
  oneLineDefinition:
    "Working out a definite integral from first principles, partial fractions or a substitution.",
  whyItMatters:
    "3 questions, 1 of them EASY. Choose the method from the shape of the integrand.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmdi-sums",
      name: "The integral as a limit of sums",
      intuition:
        "Cut the interval into \\(n\\) strips of width \\(h\\), add the rectangle areas, and let \\(n\\) grow. The limit is the area under the curve.",
      definition:
        "- \\(nh=b-a\\), and \\(h\\to0\\) as \\(n\\to\\infty\\).\n" +
        "- \\(\\displaystyle\\int_a^bf\\,dx=\\lim_{h\\to0}h\\sum_{k=0}^{n-1}f(a+kh)\\).\n" +
        "- Exponentials give a geometric series.\n" +
        "- Powers give the sums \\(\\sum k\\), \\(\\sum k^2\\).\n" +
        "- The result matches \\(F(b)-F(a)\\).",
      visualizationSlug: "jee-riemann-sum",
      formula: {
        label: "Limit of sums",
        latex: "\\int_a^b f\\,dx=\\lim_{h\\to0}h\\sum_{k=0}^{n-1}f(a+kh)",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^3x\\,dx\\) as a limit of sums.",
        steps: [
          "\\(h=\\dfrac3n\\), sum \\(=h^2\\sum_{k=0}^{n-1}k\\).",
          "\\(=\\dfrac{9(n-1)}{2n}\\).",
        ],
        answer: "\\(\\dfrac92\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\displaystyle\\int_0^1x^2dx\\) as a limit of sums and find it.",
        steps: [
          "\\(\\dfrac1{n^3}\\sum_{k=0}^{n-1}k^2=\\dfrac{(n-1)(2n-1)}{6n^2}\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      practiceSet: [
        { prompt: "Strip width for \\([1,5]\\) with \\(n\\) strips?", answer: "\\(\\dfrac4n\\)" },
        { prompt: "\\(\\lim_{h\\to0}\\dfrac{e^h-1}{h}\\)?", answer: "\\(1\\)" },
        { prompt: "\\(\\displaystyle\\int_1^2 2x\\,dx\\)?", answer: "\\(3\\)" },
        { prompt: "\\(\\sum_{k=0}^{3}k\\)?", answer: "\\(6\\)" },
      ],
      pyqExampleId: "b28ede57-048c-475c-864f-bfbf6cec3296",
      traps: [
        {
          title: "Order of the limits",
          body: "The value is \\(F(\\text{upper})-F(\\text{lower})\\). Reversing it changes the sign.",
        },
        {
          title: "Forgetting the width",
          body: "The sum of heights must be multiplied by \\(h\\), or it grows without limit.",
        },
        {
          title: "Upper and lower sums",
          body: "Starting at \\(k=0\\) or \\(k=1\\) gives different sums but the same limit. Do not let that change your final value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmdi-partial",
      name: "Partial fractions up to infinity",
      intuition:
        "A product of two quadratics splits into a difference of two simple terms, and each integrates to an inverse tangent.",
      definition:
        "- \\(\\dfrac{1}{(x^2+p)(x^2+q)}=\\dfrac{1}{q-p}\\left(\\dfrac{1}{x^2+p}-\\dfrac{1}{x^2+q}\\right)\\).\n" +
        "- \\(\\displaystyle\\int_0^\\infty\\dfrac{dx}{x^2+c^2}=\\dfrac{\\pi}{2c}\\) for \\(c>0\\).\n" +
        "- Check the dimensions: the answer must shrink as the constants grow.",
      formula: {
        label: "The basic integral",
        latex: "\\int_0^\\infty\\dfrac{dx}{x^2+c^2}=\\dfrac{\\pi}{2c}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^\\infty\\dfrac{dx}{(x^2+1)(x^2+9)}\\).",
        steps: [
          "\\(\\displaystyle =\\dfrac18\\int_0^\\infty\\left(\\dfrac1{x^2+1}-\\dfrac1{x^2+9}\\right)dx\\).",
          "\\(=\\dfrac18\\left(\\dfrac\\pi2-\\dfrac\\pi6\\right)\\).",
        ],
        answer: "\\(\\dfrac\\pi{24}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^\\infty\\dfrac{dx}{x^2+25}\\).",
        steps: [
          "Use \\(c=5\\).",
        ],
        answer: "\\(\\dfrac\\pi{10}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^\\infty\\dfrac{dx}{1+x^2}\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\dfrac{1}{x^2+1}-\\dfrac{1}{x^2+2}\\) equals?", answer: "\\(\\dfrac{1}{(x^2+1)(x^2+2)}\\)" },
        { prompt: "\\(\\tan^{-1}x\\) as \\(x\\to\\infty\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\displaystyle\\int_0^\\infty\\dfrac{dx}{x^2+36}\\)?", answer: "\\(\\dfrac\\pi{12}\\)" },
      ],
      pyqExampleId: "fef5e908-aa7a-41ad-a518-27ccd1be2d00",
      traps: [
        {
          title: "Dropping the factor in front",
          body: "The split has \\(\\dfrac{1}{q-p}\\) outside. Keep it to the end.",
        },
        {
          title: "Wrong arctangent factor",
          body: "\\(\\displaystyle\\int\\dfrac{dx}{x^2+c^2}\\) is \\(\\dfrac1c\\tan^{-1}\\dfrac xc\\). The \\(\\dfrac1c\\) is often missed.",
        },
        {
          title: "Losing pi",
          body: "An infinite limit of \\(\\tan^{-1}\\) brings in \\(\\pi\\). An option without it cannot be right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmdi-trig",
      name: "Trigonometric substitution",
      intuition:
        "A \\(1+x^2\\) or \\(1+x\\) under a root becomes a square when you put \\(x\\) as a tangent. Change the limits too.",
      definition:
        "- For \\(1+x^2\\) put \\(x=\\tan\\theta\\). For \\(a^2-x^2\\) put \\(x=a\\sin\\theta\\).\n" +
        "- With \\(\\sqrt x\\) and \\(1+x\\) put \\(x=\\tan^2\\theta\\).\n" +
        "- Change the limits into \\(\\theta\\) values.\n" +
        "- \\(\\sin^2\\theta=\\dfrac{1-\\cos2\\theta}{2}\\).",
      formula: {
        label: "Half angle",
        latex: "\\int\\sin^2\\theta\\,d\\theta=\\dfrac\\theta2-\\dfrac{\\sin2\\theta}{4}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{\\sqrt3}\\dfrac{x^2}{(1+x^2)^2}dx\\).",
        steps: [
          "\\(x=\\tan\\theta\\) gives \\(\\displaystyle\\int_0^{\\pi/3}\\sin^2\\theta\\,d\\theta\\).",
          "\\(\\left[\\dfrac\\theta2-\\dfrac{\\sin2\\theta}4\\right]_0^{\\pi/3}\\).",
        ],
        answer: "\\(\\dfrac\\pi6-\\dfrac{\\sqrt3}8\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^2\\sqrt{4-x^2}\\,dx\\).",
        steps: [
          "\\(x=2\\sin\\theta\\): \\(\\displaystyle 4\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta\\).",
        ],
        answer: "\\(\\pi\\)",
      },
      practiceSet: [
        { prompt: "\\(x=\\tan\\theta\\), \\(x=\\sqrt3\\) gives \\(\\theta=\\)?", answer: "\\(\\dfrac\\pi3\\)" },
        { prompt: "\\(x=\\tan^2\\theta\\), \\(dx=\\)?", answer: "\\(2\\tan\\theta\\sec^2\\theta\\,d\\theta\\)" },
        { prompt: "\\(x=\\sin\\theta\\), \\(x=\\dfrac12\\) gives \\(\\theta=\\)?", answer: "\\(\\dfrac\\pi6\\)" },
        { prompt: "\\(1+\\tan^2\\theta\\)?", answer: "\\(\\sec^2\\theta\\)" },
      ],
      pyqExampleId: "5e60d46d-4f78-4ec7-bdc7-ba0056560ec6",
      traps: [
        {
          title: "Old limits kept",
          body: "After substitution the limits must be values of \\(\\theta\\), not of \\(x\\).",
        },
        {
          title: "Forgetting dx",
          body: "Replace \\(dx\\) as well as the integrand, or a factor of \\(\\sec^2\\theta\\) goes missing.",
        },
      ],
    },
  ],
};
