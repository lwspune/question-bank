import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LC_ONESIDED_NOTE: SubtopicNote = {
  subtopicName: "One-sided Limits and the Greatest Integer Function",
  title: "One-sided Limits and the Greatest Integer Function",
  oneLineDefinition:
    "Limits from the left and from the right, where a modulus or a bracket changes its form.",
  whyItMatters:
    "10 questions, 8 of them EASY. Replace the bracket by a number before you do anything else.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemlc-sides",
      name: "Left limit and right limit",
      intuition:
        "On one side of the point a modulus is just the expression, and on the other it is the negative of it. Decide the side, remove the modulus, and take the limit.",
      definition:
        "- \\(x\\to a^+\\) means \\(x>a\\), and \\(x\\to a^-\\) means \\(x<a\\).\n" +
        "- \\(|x-a|=x-a\\) on the right and \\(a-x\\) on the left.\n" +
        "- The limit exists only when the two one-sided limits are equal.",
      visualizationSlug: "lim-one-sided-approach",
      formula: {
        label: "When a limit exists",
        latex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{|x-2|(x+1)}{\\sin(x-2)}\\). Find the left and right limits at 2.",
        steps: [
          "On the right \\(|x-2|=x-2\\), so the limit is \\(1\\cdot3\\).",
          "On the left \\(|x-2|=-(x-2)\\), so the limit is \\(-1\\cdot3\\).",
        ],
        answer: "Left \\(-3\\), right \\(3\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=ax+2\\) for \\(x<1\\) and \\(f(x)=\\dfrac{3x}{a}\\) for \\(x\\ge1\\). For which \\(a\\) does \\(\\lim_{x\\to1}f(x)\\) exist?",
        steps: [
          "\\(a+2=\\dfrac3a\\), so \\(a^2+2a-3=0\\).",
          "\\((a+3)(a-1)=0\\).",
        ],
        answer: "\\(a=1\\) or \\(a=-3\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0^-}\\dfrac{|x|}{x}\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(\\lim_{x\\to4^+}\\dfrac{|4-x|}{x-4}\\)?", answer: "1" },
        { prompt: "\\(\\lim_{x\\to4^-}\\dfrac{|4-x|}{x-4}\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(f=x+1\\) for \\(x<2\\), \\(f=5-x\\) for \\(x>2\\). \\(\\lim_{x\\to2}f\\)?", answer: "3" },
      ],
      pyqExampleId: "27fe4185-ec7c-4fb9-8072-0c2e2d2eec95",
      traps: [
        {
          title: "The modulus is never negative",
          body: "For \\(x>5\\), \\(|5-x|\\) is \\(x-5\\), not \\(5-x\\). The wrong choice turns 10 into \\(-10\\), and KEAM printed both.",
        },
        {
          title: "Keep both roots",
          body: "An equation such as \\(a+3=\\dfrac4a\\) is a quadratic. Each root gives a limit that exists, so both are answers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlc-gif",
      name: "Limits and jumps of the greatest integer function",
      intuition:
        "Just to the left of an integer \\(n\\), \\([x]\\) is already \\(n-1\\). Just to the right it is \\(n\\). So near one side of a point the bracket is a constant, and you may replace it by that number.",
      definition:
        "- \\(x\\to n^-\\): \\([x]=n-1\\). \\(x\\to n^+\\): \\([x]=n\\).\n" +
        "- \\([x]\\) and \\(x-[x]\\) jump at every integer, and nowhere else.\n" +
        "- \\(x\\left[\\dfrac kx\\right]\\to k\\) as \\(x\\to0^+\\), because \\(\\dfrac kx-1<\\left[\\dfrac kx\\right]\\le\\dfrac kx\\).",
      visualizationSlug: "greatest-integer-staircase",
      formula: {
        label: "Value beside an integer",
        latex: "\\lim_{x\\to n^-}[x]=n-1,\\qquad\\lim_{x\\to n^+}[x]=n",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to3^-}\\left([x]+\\dfrac{|x-3|}{x-3}\\right)\\).",
        steps: [
          "Just left of 3, \\([x]=2\\).",
          "\\(|x-3|=-(x-3)\\), so the fraction is \\(-1\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "At how many points of \\((-2,4)\\) is \\([x]\\) discontinuous?",
        steps: [
          "The integers inside are \\(-1,0,1,2,3\\).",
        ],
        answer: "5",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0^-}[x]\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(\\lim_{x\\to5^+}\\dfrac{[x]-5}{x-5}\\)?", answer: "0" },
        { prompt: "\\(\\lim_{x\\to0^+}x\\left[\\dfrac4x\\right]\\)?", answer: "4" },
        { prompt: "\\(\\lim_{x\\to1^-}\\dfrac{\\cos[x]}{1+[x]}\\)?", answer: "1" },
      ],
      pyqExampleId: "775d69fa-d0ce-4bba-b885-51c7d86e7bf5",
      traps: [
        {
          title: "Left of zero is minus one",
          body: "\\([x]=-1\\) for \\(-1\\le x<0\\). So \\(\\dfrac{\\sin[x]}{[x]}\\) is \\(\\dfrac{\\sin(-1)}{-1}=\\sin1\\). The famous limit 1 does not apply, and KEAM printed 1.",
        },
        {
          title: "Open interval, open ends",
          body: "In \\((0,6)\\) the points 0 and 6 are not included. Count only the integers strictly inside.",
        },
      ],
    },
  ],
};
