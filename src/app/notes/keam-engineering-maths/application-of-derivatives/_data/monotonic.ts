import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_AD_MONOTONIC_NOTE: SubtopicNote = {
  subtopicName: "Increasing and Decreasing Functions",
  title: "Increasing and Decreasing Functions",
  oneLineDefinition:
    "Finding the intervals where a function rises or falls from the sign of its derivative.",
  whyItMatters:
    "20 questions, 10 from 2026. A factorised derivative and a sign line give the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemad-sign",
      name: "Sign of the derivative",
      intuition:
        "The derivative is the slope. Its zeros cut the number line into intervals, and on each interval the slope keeps one sign.",
      definition:
        "- \\(f'(x)>0\\): increasing. \\(f'(x)<0\\): decreasing.\n" +
        "- Factorise \\(f'\\), mark its zeros, and test one point in each interval.\n" +
        "- For \\(k(x-p)(x-q)\\) with \\(k>0\\) and \\(p<q\\): negative between \\(p\\) and \\(q\\), positive outside.\n" +
        "- A squared factor does not change the sign.",
      visualizationSlug: "aod-sign-of-derivative",
      formula: {
        label: "Test",
        latex: "f'(x)>0\\ \\Rightarrow\\ \\text{increasing},\\qquad f'(x)<0\\ \\Rightarrow\\ \\text{decreasing}",
      },
      authoredExample: {
        prompt: "Where is \\(f(x)=x^3-6x^2-15x+4\\) decreasing?",
        steps: [
          "\\(f'(x)=3x^2-12x-15=3(x-5)(x+1)\\).",
          "It is negative between the zeros.",
        ],
        answer: "\\((-1,5)\\)",
      },
      selfCheckExample: {
        prompt: "Where is \\(f(x)=x^4-8x^2\\) increasing?",
        steps: [
          "\\(f'(x)=4x(x-2)(x+2)\\).",
          "Signs from the left: \\(-,+,-,+\\).",
        ],
        answer: "\\([-2,0]\\) and \\([2,\\infty)\\)",
      },
      practiceSet: [
        { prompt: "\\(x^2-8x\\) is increasing for?", answer: "\\(x\\ge4\\)" },
        { prompt: "\\(x^3-3x\\) is decreasing on?", answer: "\\([-1,1]\\)" },
        { prompt: "\\(x^2(3-x)\\) is increasing on?", answer: "\\([0,2]\\)" },
        { prompt: "Is \\(x^3+5x\\) ever decreasing?", answer: "No" },
      ],
      pyqExampleId: "a7d33dbd-94f6-4c74-bb20-828a118dab3d",
      traps: [
        {
          title: "Between or outside",
          body: "For a positive leading term the derivative is negative between its roots. For \\(f'(x)=6(x-2)(x-3)\\) the function decreases on \\((2,3)\\) and increases on both sides of it.",
        },
        {
          title: "Three zeros, four intervals",
          body: "\\(6x(2x-1)(2x+1)\\) changes sign at each zero. Do not forget the zero at \\(x=0\\): the function rises on \\(\\left(-\\dfrac12,0\\right)\\) too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemad-reason",
      name: "Functions other than polynomials",
      intuition:
        "You rarely need the zeros of a difficult derivative. It is enough to show that it has one sign on the whole interval, using simple bounds.",
      definition:
        "- Bounds: \\(-1\\le\\sin x\\le1\\), \\(e^x>0\\), and \\(\\log u>0\\) for \\(u>1\\).\n" +
        "- \\(\\sin x+\\cos x\\) is decreasing where \\(\\sin x\\ge\\cos x\\).\n" +
        "- An increasing function of a decreasing function is decreasing.\n" +
        "- A quadratic with positive leading term and negative discriminant is always positive.\n" +
        "- If \\(f'(x)=0\\) everywhere, \\(f\\) is constant.",
      formula: {
        label: "Composite functions",
        latex: "h=f(g(x))\\ \\Rightarrow\\ h'(x)=f'(g(x))\\,g'(x)",
      },
      authoredExample: {
        prompt: "Show whether \\(f(x)=3x+2\\sin x\\) is increasing or decreasing on \\(\\mathbb R\\).",
        steps: [
          "\\(f'(x)=3+2\\cos x\\).",
          "\\(2\\cos x\\ge-2\\), so \\(f'(x)\\ge1\\).",
        ],
        answer: "Increasing on \\(\\mathbb R\\)",
      },
      selfCheckExample: {
        prompt: "\\(|f(a)-f(b)|\\le5(a-b)^2\\) for all real \\(a,b\\), and \\(f(3)=7\\). Find \\(f(10)\\).",
        steps: [
          "Divide by \\(|a-b|\\) and let \\(b\\to a\\): \\(f'(a)=0\\).",
          "So \\(f\\) is constant.",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "Is \\(e^x+x\\) increasing on \\(\\mathbb R\\)?", answer: "Yes" },
        { prompt: "\\(f\\) and \\(g\\) both decreasing. \\(f(g(x))\\)?", answer: "Increasing" },
        { prompt: "Is \\(\\cos x-2x\\) decreasing on \\(\\mathbb R\\)?", answer: "Yes", method: "\\(-\\sin x-2<0\\)" },
        { prompt: "\\(x^2+6x+10\\) is always positive because?", answer: "\\(36-40<0\\)" },
      ],
      pyqExampleId: "6e191295-3eaf-46bf-89c3-b923a702a5fc",
      traps: [
        {
          title: "A bound is enough",
          body: "For \\(-2\\sin x-1\\) on \\((0,\\pi)\\), \\(\\sin x>0\\) already makes it negative. Solving \\(\\sin x=-\\dfrac12\\) leads nowhere in this interval.",
        },
        {
          title: "Only means only",
          body: "An option that says \"increasing only on \\((0,e)\\)\" is false if the function also increases elsewhere. Read this word before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemad-constant",
      name: "Finding a constant from the interval",
      intuition:
        "If the function increases only between two points, the derivative is zero at both. If it increases on a whole interval, the derivative must be 0 or more at its worst point.",
      definition:
        "- Increasing only on \\((p,q)\\): \\(p\\) and \\(q\\) are the roots of \\(f'(x)=0\\). Compare the coefficients.\n" +
        "- Increasing on \\([p,q]\\): least value of \\(f'\\) on the interval \\(\\ge0\\).\n" +
        "- A linear \\(f'\\) takes its least value at an end.",
      formula: {
        label: "Roots of the derivative",
        latex: "f'(x)=k(x-p)(x-q)",
      },
      authoredExample: {
        prompt: "\\(f(x)=2x^3-3kx^2+12x\\) is decreasing only on \\((1,2)\\). Find \\(k\\).",
        steps: [
          "\\(f'(x)=6x^2-6kx+12=6(x-1)(x-2)\\).",
          "\\(6k=18\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=x^2-kx+5\\) is increasing on \\([3,8]\\). Find the greatest \\(k\\).",
        steps: [
          "\\(2x-k\\ge0\\) at \\(x=3\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "\\(f'(x)=3(x-1)(x-k)\\) and \\(f\\) decreases on \\((1,4)\\) only. \\(k\\)?", answer: "4" },
        { prompt: "\\(x^2+ax\\) is increasing for \\(x\\ge2\\) only. \\(a\\)?", answer: "\\(-4\\)" },
        { prompt: "\\(f'=2x+a\\ge0\\) on \\([5,9]\\). Least \\(a\\)?", answer: "\\(-10\\)" },
        { prompt: "\\(-x^3+6x^2-kx\\) increases only on \\((1,3)\\). \\(k\\)?", answer: "9" },
      ],
      pyqExampleId: "0773854c-9323-47c3-9169-f4c275c43198",
      traps: [
        {
          title: "Test the worst end",
          body: "For \\(2x+a\\) on \\([1,2]\\) the least value is at \\(x=1\\). Using \\(x=2\\) gives \\(-4\\), which KEAM printed.",
        },
        {
          title: "Sign of the leading term",
          body: "\\(-3(x-1)(x-5)\\) is positive between 1 and 5. The minus in front must be kept when you compare the constant term.",
        },
      ],
    },
  ],
};
