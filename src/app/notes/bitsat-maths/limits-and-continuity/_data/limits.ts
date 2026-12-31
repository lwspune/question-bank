import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_LC_LIMITS_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Limits",
  title: "Evaluating Limits",
  oneLineDefinition:
    "Removing the zero over zero form by factorising, rationalising, standard limits or series.",
  whyItMatters:
    "7 questions, 4 of them EASY. The form tells you which tool to use.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmlc-algebra",
      name: "Factorise, rationalise or substitute",
      intuition:
        "Zero over zero means the top and bottom share a factor that vanishes. Bring it out and cancel it.",
      definition:
        "- **Root in the top**: multiply by the conjugate.\n" +
        "- **Cube roots**: put \\(t\\) equal to the root, so the expression becomes a ratio of polynomials.\n" +
        "- **Difference of squares**: \\(a^2-t^2=(a-t)(a+t)\\).\n" +
        "- **At infinity**: divide out the fraction first. A finite limit needs the coefficient of \\(x\\) to be zero.",
      formula: {
        label: "Power limit",
        latex: "\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=na^{n-1}",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{(8+x)^{1/3}-2}{x}\\).",
        steps: [
          "Put \\(t=(8+x)^{1/3}\\), so \\(x=t^3-8\\).",
          "The ratio is \\(\\dfrac{1}{t^2+2t+4}\\).",
        ],
        answer: "\\(\\dfrac1{12}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\lim_{x\\to\\infty}\\left(\\dfrac{x^2+1}{x+1}-ax-b\\right)=3\\). Find \\(a\\) and \\(b\\).",
        steps: [
          "\\(\\dfrac{x^2+1}{x+1}=x-1+\\dfrac{2}{x+1}\\).",
          "So \\(1-a=0\\) and \\(-1-b=3\\).",
        ],
        answer: "\\(a=1,\\ b=-4\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to2}\\dfrac{x^3-8}{x-2}\\)?", answer: "\\(12\\)" },
        { prompt: "\\(\\lim_{x\\to\\infty}\\dfrac{3x^2+1}{x^2-x}\\)?", answer: "\\(3\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sqrt{9+x}-3}{x}\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{(1+x)^5-1}{x}\\)?", answer: "\\(5\\)" },
      ],
      pyqExampleId: "952dfba2-3c85-4275-a58b-0b152f96f3a5",
      traps: [
        {
          title: "Sign after cancelling",
          body: "Factors such as \\(t-3\\) and \\(3-t\\) differ by a sign. Write the order carefully before you cancel.",
        },
        {
          title: "Other constant",
          body: "In a limit at infinity, the value of \\(b\\) comes from the leftover constant, after \\(a\\) is fixed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmlc-trig",
      name: "Standard trigonometric limits",
      intuition:
        "Near zero, \\(1-\\cos u\\) behaves like half of \\(u^2\\). Replace each such factor by its leading term.",
      definition:
        "- \\(\\dfrac{\\sin u}{u}\\to1\\) and \\(\\dfrac{\\tan u}{u}\\to1\\)\n" +
        "- \\(1-\\cos u\\approx\\dfrac{u^2}{2}\\)\n" +
        "- **Nested form**: apply the rule to the outer function, then to the inner one.\n" +
        "- **Grouped terms**: \\(1-p-q+pq=(1-p)(1-q)\\).",
      formula: {
        label: "Cosine limit",
        latex: "\\lim_{u\\to0}\\dfrac{1-\\cos u}{u^2}=\\dfrac12",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{(1-\\cos x)(1-\\cos 2x)}{x^4}\\).",
        steps: [
          "The factors behave like \\(\\dfrac{x^2}{2}\\) and \\(2x^2\\).",
          "Their product is \\(x^4\\).",
        ],
        answer: "\\(1\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{1-\\cos 4x}{x^2}\\).",
        steps: [
          "\\(1-\\cos 4x\\approx\\dfrac{16x^2}{2}\\).",
        ],
        answer: "\\(8\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sin 7x}{\\sin 2x}\\)?", answer: "\\(\\dfrac72\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\tan 5x}{x}\\)?", answer: "\\(5\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{1-\\cos 3x}{x^2}\\)?", answer: "\\(\\dfrac92\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sin x^2}{x}\\)?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "720be969-606a-423a-8d71-be01cc6c2d24",
      traps: [
        {
          title: "Square the whole angle",
          body: "If \\(u=cx^2\\), then \\(u^2=c^2x^4\\). Square the constant as well.",
        },
        {
          title: "Halves multiply",
          body: "Each cosine factor brings its own half. Missing one changes the answer by a factor of two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmlc-series",
      name: "Limits by series expansion",
      intuition:
        "When the first terms cancel, the answer lives in a later term. A series shows that term.",
      definition:
        "- \\(\\sin x=x-\\dfrac{x^3}{6}+\\dots\\)\n" +
        "- \\(\\tan x=x+\\dfrac{x^3}{3}+\\dots\\)\n" +
        "- \\(\\ln(1+x)=x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}-\\dots\\)\n" +
        "- \\(e^u=1+u+\\dfrac{u^2}{2}+\\dots\\)\n" +
        "- **Shift first**: for \\(x\\to\\dfrac\\pi2\\), put \\(x=\\dfrac\\pi2-t\\).\n" +
        "- \\((1+x)^{1/x}=e^{\\ln(1+x)/x}\\).",
      formula: {
        label: "Difference of tan and sin",
        latex: "\\tan t-\\sin t\\approx\\dfrac{t^3}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{\\tan x-x}{x^3}\\).",
        steps: [
          "\\(\\tan x-x\\approx\\dfrac{x^3}{3}\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\lim_{x\\to0}\\dfrac{e^x-1-x}{x^2}\\).",
        steps: [
          "\\(e^x-1-x\\approx\\dfrac{x^2}{2}\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{x-\\sin x}{x^3}\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\ln(1+x)-x}{x^2}\\)?", answer: "\\(-\\dfrac12\\)" },
        { prompt: "\\(\\lim_{x\\to0}(1+x)^{1/x}\\)?", answer: "\\(e\\)" },
        { prompt: "Cube the term: \\(\\pi-2x\\) when \\(x=\\dfrac\\pi2-t\\), cubed?", answer: "\\(8t^3\\)" },
      ],
      pyqExampleId: "eeec6bff-6f01-4c5f-abcc-2fa4dc507d94",
      traps: [
        {
          title: "Cutting the series early",
          body: "If the first terms cancel, keep one more term. Replacing each function by \\(x\\) gives zero wrongly.",
        },
        {
          title: "The factor after shifting",
          body: "A bracket such as \\(\\pi-2x\\) becomes \\(2t\\). Its power must be applied to the \\(2\\) as well.",
        },
      ],
    },
  ],
};
