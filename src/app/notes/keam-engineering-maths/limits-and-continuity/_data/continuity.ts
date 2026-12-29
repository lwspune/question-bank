import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LC_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity at a Point and on an Interval",
  title: "Continuity at a Point and on an Interval",
  oneLineDefinition:
    "Choosing constants so that a function has no break, and finding the points where it does break.",
  whyItMatters:
    "16 questions, 13 of them EASY. Write one equation at the point where the formula changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemlc-join",
      name: "Join two pieces",
      intuition:
        "Each piece is continuous on its own. The only risk is at the point where they meet, so make the two pieces agree there.",
      definition:
        "- Put the meeting point into both formulas and set them equal.\n" +
        "- The value \\(f(a)\\) belongs to the piece with \\(\\le\\) or \\(\\ge\\).\n" +
        "- For a maximum of two functions, find which one is larger at that point.",
      formula: {
        label: "Continuity at a",
        latex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=f(a)",
      },
      authoredExample: {
        prompt: "\\(f(x)=x^2+a\\) for \\(x<2\\) and \\(f(x)=bx+1\\) for \\(x\\ge2\\) is continuous. Find \\(2b-a\\).",
        steps: [
          "At 2: \\(4+a=2b+1\\).",
          "\\(2b-a=3\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=kx+2\\) for \\(x\\le3\\) and \\(f(x)=x^2-1\\) for \\(x>3\\) is continuous. Find \\(k\\).",
        steps: [
          "\\(3k+2=8\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "\\(x^2\\) for \\(x<3\\), \\(4x-k\\) for \\(x\\ge3\\). \\(k\\)?", answer: "3" },
        { prompt: "\\(x+k\\) for \\(x<0\\), \\(3\\cos x\\) for \\(x\\ge0\\). \\(k\\)?", answer: "3" },
        { prompt: "\\(ax+1\\) for \\(x<1\\), \\(5\\) for \\(x\\ge1\\). \\(a\\)?", answer: "4" },
        { prompt: "\\(\\max(\\cos x,\\sin x)\\) at \\(x=0\\)?", answer: "1" },
      ],
      pyqExampleId: "06eab2b3-5d76-4197-8e01-406e01130419",
      traps: [
        {
          title: "You may not need each constant",
          body: "One equation cannot give both \\(\\alpha\\) and \\(\\beta\\). Rearrange it into the combination in the question, such as \\(\\alpha+\\beta\\).",
        },
        {
          title: "Substitute into the whole piece",
          body: "At \\(x=2\\) the piece \\(4x-\\alpha\\) is \\(8-\\alpha\\). Writing \\(4-\\alpha\\) gives \\(\\alpha=0\\), which KEAM printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlc-fill",
      name: "Fill the hole",
      intuition:
        "A fraction that is \\(\\dfrac00\\) at one point has a hole there. The function becomes continuous if the value given at that point is the limit.",
      definition:
        "- Set \\(f(a)=\\lim_{x\\to a}f(x)\\).\n" +
        "- Find the limit by factorising, or by \\(\\dfrac{\\tan kx}{x}\\to k\\).\n" +
        "- \\(1-\\sec^2\\theta=-\\tan^2\\theta\\) changes a difference into a square.",
      formula: {
        label: "Continuous at a point",
        latex: "f(a)=\\lim_{x\\to a}f(x)",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{x^2+2x-15}{x-3}\\) for \\(x\\ne3\\) and \\(f(3)=k\\) is continuous. Find \\(k\\).",
        steps: [
          "\\(x^2+2x-15=(x-3)(x+5)\\).",
          "The limit at 3 is 8.",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=\\dfrac{\\sin ax+\\tan2x}{x}\\) for \\(x\\ne0\\) and \\(f(0)=9\\) is continuous. Find \\(a\\).",
        steps: [
          "The limit is \\(a+2\\).",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{x^2-49}{x-7}\\), \\(f(7)=k\\). \\(k\\)?", answer: "14" },
        { prompt: "\\(\\dfrac{\\sin3x}{x}\\), \\(f(0)=k\\). \\(k\\)?", answer: "3" },
        { prompt: "\\(\\dfrac{1-\\cos x}{x^2}\\), \\(f(0)=k\\). \\(k\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\dfrac{-\\tan^2kx}{kx^2}\\), \\(f(0)=-5\\). \\(k\\)?", answer: "5" },
      ],
      pyqExampleId: "059616eb-86ae-4997-87a1-b889b2bd3fda",
      traps: [
        {
          title: "The value is the limit, not zero",
          body: "At the hole the fraction is not defined. Putting the number in and writing 0 is wrong, although 0 appears among KEAM's options.",
        },
        {
          title: "Divide the square by the constant",
          body: "\\(\\dfrac{\\tan^2\\alpha x}{\\alpha x^2}\\to\\dfrac{\\alpha^2}{\\alpha}=\\alpha\\). Leaving \\(\\alpha^2\\) would give a wrong equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemlc-where",
      name: "Where a function is continuous",
      intuition:
        "Polynomials, roots, exponentials and trigonometric functions have no breaks inside their domains. So look for points where the formula has no meaning: a zero denominator or a negative number under a root.",
      definition:
        "- A rational function breaks only where its denominator is 0.\n" +
        "- \\(f(f(x))\\) breaks where the inner \\(f(x)\\) breaks, and where \\(f(x)\\) equals a break point of the outer function.\n" +
        "- A sum of roots is continuous where every root is defined.",
      visualizationSlug: "lim-discontinuity-types",
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{1}{x-3}\\). Find the points of discontinuity of \\(f(f(x))\\).",
        steps: [
          "The inner function breaks at \\(x=3\\).",
          "The outer function breaks when \\(f(x)=3\\): \\(x-3=\\dfrac13\\), so \\(x=\\dfrac{10}{3}\\).",
        ],
        answer: "\\(3\\) and \\(\\dfrac{10}{3}\\)",
      },
      selfCheckExample: {
        prompt: "On which interval is \\(\\sqrt{x+5}+\\sqrt{x-1}\\) continuous?",
        steps: [
          "\\(x\\ge-5\\) and \\(x\\ge1\\) together.",
        ],
        answer: "\\([1,\\infty)\\)",
      },
      practiceSet: [
        { prompt: "Breaks of \\(\\dfrac{x}{x^2-9}\\)?", answer: "\\(\\pm3\\)" },
        { prompt: "Breaks of \\(\\dfrac{x}{x^2+4}\\)?", answer: "None" },
        { prompt: "Is \\(xe^{1/x}\\) continuous at 0?", answer: "No, it is not defined there" },
        { prompt: "\\(f=\\dfrac1x\\), \\(g=\\dfrac{1}{x-2}\\). Breaks of \\(g(f(x))\\)?", answer: "\\(0\\) and \\(\\dfrac12\\)" },
      ],
      pyqExampleId: "7ebf6f6d-2425-46ea-b908-75fbc894df84",
      traps: [
        {
          title: "Do not simplify first",
          body: "\\(f(f(x))\\) may simplify to a form that looks fine at \\(x=2\\). The inner function is still not defined there, so 2 stays in the list.",
        },
        {
          title: "A zero numerator is not a break",
          body: "\\(\\dfrac{x}{x^2-4}\\) is 0 at \\(x=0\\) and continuous. KEAM printed \\(\\{0,-2,2\\}\\) for those who add it.",
        },
      ],
    },
  ],
};
