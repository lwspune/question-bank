import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_LC_LIMITS_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Limits",
  title: "Evaluating Limits",
  oneLineDefinition:
    "Finding limits of the form 0 over 0 by algebra or a standard limit, and left and right limits of piecewise functions.",
  whyItMatters:
    "7 questions, 6 of them EASY. The first step is always the same: put the number in and see what form you get.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmlc-algebra",
      name: "Algebraic limits",
      intuition:
        "The form \\(\\dfrac00\\) says that top and bottom share a factor that goes to 0. The limit looks at \\(x\\) near the point, not at it. So you may cancel that factor and then put the number in.",
      definition:
        "- Factorise, or multiply by the conjugate when there is a square root.\n" +
        "- \\(\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=na^{n-1}\\).\n" +
        "- A substitution such as \\(x=t^2\\) removes roots.\n" +
        "- If the bottom goes to 0 and the limit is finite, the top must also go to 0.\n" +
        "- L'Hospital's rule for \\(\\dfrac00\\): differentiate top and bottom separately.",
      formula: {
        label: "Standard algebraic limit",
        latex: "\\lim_{x\\to a}\\dfrac{x^n-a^n}{x-a}=n\\,a^{n-1}",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to4}\\dfrac{x\\sqrt x-8}{\\sqrt x-2}\\).",
        steps: [
          "Put \\(x=t^2\\) with \\(t\\to2\\): \\(\\dfrac{t^3-8}{t-2}\\).",
          "By the standard limit this is \\(3\\times2^2\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "\\(\\lim_{x\\to2}\\dfrac{x^2+px+q}{x-2}=7\\). Find \\(p\\) and \\(q\\).",
        steps: [
          "Limit of the derivative: \\(4+p=7\\), so \\(p=3\\).",
          "The top is 0 at 2: \\(4+6+q=0\\).",
        ],
        answer: "\\(p=3\\), \\(q=-10\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to5}\\dfrac{x^2-25}{x-5}\\)?", answer: "10" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sqrt{9+x}-3}{x}\\)?", answer: "\\(\\dfrac16\\)" },
        { prompt: "\\(\\lim_{x\\to1}\\dfrac{x^{10}-1}{x-1}\\)?", answer: "10" },
        { prompt: "\\(\\lim_{x\\to2}(x^2+3x)\\)?", answer: "10" },
      ],
      pyqExampleId: "b7883edf-9062-4435-af75-44f14f998e05",
      traps: [
        {
          title: "Use the finite limit",
          body: "When the bottom is \\(x-3\\) and the limit exists, the top is 0 at \\(x=3\\). For \\(a+b\\) this single fact was enough. You did not need \\(a\\) and \\(b\\) one by one.",
        },
        {
          title: "Conjugate goes below",
          body: "\\(\\dfrac{\\sqrt{3+h}-\\sqrt3}{h}\\) becomes \\(\\dfrac{1}{\\sqrt{3+h}+\\sqrt3}\\). The root ends in the denominator, so \\(2\\sqrt3\\) is upside down. It was printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmlc-trig",
      name: "Trigonometric limits",
      intuition:
        "For a tiny angle in radians, the arc and the height are almost the same, so \\(\\dfrac{\\sin x}{x}\\to1\\). Most trigonometric limits are brought to this one by a formula or a change of variable.",
      definition:
        "- \\(\\lim_{x\\to0}\\dfrac{\\sin kx}{x}=k\\) and \\(\\lim_{x\\to0}\\dfrac{\\tan kx}{x}=k\\).\n" +
        "- \\(\\lim_{x\\to0}\\dfrac{1-\\cos x}{x^2}=\\dfrac12\\).\n" +
        "- \\(\\sin C-\\sin D=2\\cos\\dfrac{C+D}{2}\\sin\\dfrac{C-D}{2}\\).\n" +
        "- Derivatives for L'Hospital's rule: \\((\\cot x)'=-\\operatorname{cosec}^2x\\), \\((\\cos x)'=-\\sin x\\).",
      formula: {
        label: "Difference of sines",
        latex: "\\sin(a+x)-\\sin(a-x)=2\\cos a\\,\\sin x",
      },
      authoredExample: {
        prompt: "Find \\(\\lim_{x\\to\\dfrac\\pi4}\\dfrac{1-\\tan x}{\\sin x-\\cos x}\\).",
        steps: [
          "\\(1-\\tan x=\\dfrac{\\cos x-\\sin x}{\\cos x}\\).",
          "Cancel: \\(-\\dfrac{1}{\\cos x}\\).",
        ],
        answer: "\\(-\\sqrt2\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sin(5+x)-\\sin(5-x)}{x}\\) has the form \\(A\\cos B\\). Find \\(A\\) and \\(B\\).",
        steps: [
          "The top is \\(2\\cos5\\sin x\\).",
        ],
        answer: "\\(A=2\\), \\(B=5\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\sin3x}{x}\\)?", answer: "3" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{\\tan2x}{\\sin7x}\\)?", answer: "\\(\\dfrac27\\)" },
        { prompt: "\\(\\lim_{x\\to0}\\dfrac{1-\\cos x}{x}\\)?", answer: "0" },
        { prompt: "\\(\\lim_{x\\to\\pi}\\dfrac{\\sin x}{\\pi-x}\\)?", answer: "1" },
      ],
      pyqExampleId: "df1a45be-6766-4ebe-ab79-20161bbf3aac",
      traps: [
        {
          title: "Differentiate separately",
          body: "L'Hospital's rule is not the quotient rule. Differentiate the top, differentiate the bottom, and then divide.",
        },
        {
          title: "Check the form first",
          body: "The rule works only for \\(\\dfrac00\\) or \\(\\dfrac\\infty\\infty\\). If the bottom is not 0, just put the number in.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmlc-sided",
      name: "Left and right limits",
      intuition:
        "You can walk to a point from the left or from the right. Each side has its own formula in a piecewise function. The limit exists only if both walks end at the same height.",
      definition:
        "- Left limit: use the formula for \\(x<a\\). Right limit: use the formula for \\(x>a\\).\n" +
        "- The limit exists when both are equal. The value \\(f(a)\\) plays no part.\n" +
        "- Away from the join, only one formula is needed.\n" +
        "- A quadratic with roots \\(\\alpha,\\beta\\): \\(x^2-(\\alpha+\\beta)x+\\alpha\\beta=0\\).",
      visualizationSlug: "lim-one-sided-approach",
      formula: {
        label: "When a limit exists",
        latex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
      },
      authoredExample: {
        prompt: "\\(f(x)=x^2+2\\) for \\(x\\le3\\) and \\(f(x)=4x-1\\) for \\(x>3\\). Find \\(\\lim_{x\\to3}f(x)+\\lim_{x\\to4}f(x)\\).",
        steps: [
          "At 3: left \\(9+2=11\\), right \\(12-1=11\\).",
          "At 4: \\(16-1=15\\).",
        ],
        answer: "26",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=3x\\) for \\(x<1\\) and \\(f(x)=x+5\\) for \\(x\\ge1\\). Write the quadratic whose roots are the left and right limits at 1.",
        steps: [
          "Left 3, right 6.",
          "Sum 9, product 18.",
        ],
        answer: "\\(x^2-9x+18=0\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lim_{x\\to0^+}\\dfrac{|x|}{x}\\)?", answer: "1" },
        { prompt: "\\(\\lim_{x\\to0^-}\\dfrac{|x|}{x}\\)?", answer: "\\(-1\\)" },
        { prompt: "\\(\\lim_{x\\to2^-}[x]\\)?", answer: "1" },
        { prompt: "\\(f(x)=x\\) for \\(x\\ne3\\), \\(f(3)=8\\). \\(\\lim_{x\\to3}f(x)\\)?", answer: "3" },
      ],
      pyqExampleId: "8212ff09-9425-42c7-b46a-7d1df79a8dd5",
      traps: [
        {
          title: "Is the point a join?",
          body: "For \\(x\\to1\\) in the 2026 question both sides use \\(x+1\\), because the join is at 2. Do not use one formula for each side at every point.",
        },
        {
          title: "Two different limits are allowed",
          body: "The 2022 question only asked for the two one-sided values, 3 and 7. They differ, so the limit itself does not exist, but the question can still be answered.",
        },
      ],
    },
  ],
};
