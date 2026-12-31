import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_LC_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity and Differentiability",
  title: "Continuity and Differentiability",
  oneLineDefinition:
    "Checking or forcing continuity where the rule of a function changes.",
  whyItMatters:
    "3 questions. Compare the left limit, the right limit and the value at the point.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmlc-value",
      name: "Choosing the value that makes it continuous",
      intuition:
        "A function is continuous at a point when its value there equals the number it is heading to.",
      definition:
        "- **Condition**: \\(\\lim_{x\\to a}f(x)=f(a)\\).\n" +
        "- The limit is found from the rule that holds **near** \\(a\\).\n" +
        "- The separate value at \\(a\\) is then set equal to it.\n" +
        "- A gap that one value can fill is called removable.",
      formula: {
        label: "Continuity at a point",
        latex: "\\lim_{x\\to a}f(x)=f(a)",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{e^{4x}-1}{x}\\) for \\(x\\ne0\\) and \\(f(0)=k\\). Find \\(k\\) for continuity.",
        steps: [
          "\\(\\dfrac{e^{4x}-1}{4x}\\cdot4\\to4\\).",
        ],
        answer: "\\(k=4\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=\\dfrac{1-\\cos 2x}{x^2}\\) for \\(x\\ne0\\), \\(f(0)=k\\). Find \\(k\\).",
        steps: [
          "\\(1-\\cos2x\\approx2x^2\\).",
        ],
        answer: "\\(k=2\\)",
      },
      practiceSet: [
        { prompt: "Value to fill \\(\\dfrac{x^2-25}{x-5}\\) at \\(5\\)?", answer: "\\(10\\)" },
        { prompt: "Value to fill \\(\\dfrac{\\tan 4x}{x}\\) at \\(0\\)?", answer: "\\(4\\)" },
        { prompt: "\\(x+a\\) for \\(x<2\\), \\(x^2\\) for \\(x\\ge2\\). Value of \\(a\\)?", answer: "\\(2\\)" },
        { prompt: "Is \\(x|x|\\) continuous at \\(0\\)?", answer: "Yes" },
      ],
      pyqExampleId: "a36de2b7-d774-412f-8c26-d91505957f82",
      traps: [
        {
          title: "Angle factor",
          body: "The limit of \\(\\dfrac{\\sin ax}{x}\\) is \\(a\\), not \\(1\\) and not \\(\\dfrac1a\\).",
        },
        {
          title: "Value of the function at the point",
          body: "Do not substitute \\(x=a\\) in a rule that is defined only for \\(x\\ne a\\).",
        },
        {
          title: "Matching the wrong side",
          body: "A given value at the point is not the limit. Compute the limit first, then compare.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmlc-sides",
      name: "One sided limits with a modulus",
      intuition:
        "A modulus is two different rules, one on each side of its zero. The function is continuous only if both sides agree.",
      definition:
        "- \\(|x-a|=x-a\\) for \\(x>a\\), and \\(a-x\\) for \\(x<a\\).\n" +
        "- Factorise the denominator separately on each side.\n" +
        "- **Jump**: both sides finite but unequal.\n" +
        "- **Infinite break**: one side grows without bound.\n" +
        "- In both cases no value at \\(a\\) can make it continuous.",
      visualizationSlug: "lim-one-sided-approach",
      formula: {
        label: "Both sides must agree",
        latex: "\\lim_{x\\to a^-}f=\\lim_{x\\to a^+}f=f(a)",
      },
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{x^2-9}{x^2-4|x-3|-9}\\). Find both one sided limits at \\(3\\).",
        steps: [
          "Right: \\(\\dfrac{x+3}{x-1}\\to3\\).",
          "Left: \\(\\dfrac{x+3}{x+7}\\to\\dfrac35\\).",
        ],
        answer: "\\(\\dfrac35\\) and \\(3\\), so no limit exists",
      },
      selfCheckExample: {
        prompt: "Find both one sided limits of \\(\\dfrac{|x-4|}{x-4}\\) at \\(4\\).",
        steps: [
          "The ratio is \\(-1\\) on the left and \\(1\\) on the right.",
        ],
        answer: "\\(-1\\) and \\(1\\)",
      },
      practiceSet: [
        { prompt: "\\(|x-5|\\) for \\(x<5\\)?", answer: "\\(5-x\\)" },
        { prompt: "Left limit of \\(\\dfrac{|x|}{x}\\) at \\(0\\)?", answer: "\\(-1\\)" },
        { prompt: "Right limit of \\(\\dfrac{1}{x-2}\\) at \\(2\\)?", answer: "\\(+\\infty\\)" },
        { prompt: "Is \\(|x-1|\\) continuous at \\(1\\)?", answer: "Yes" },
      ],
      pyqExampleId: "69fb0aca-32bc-40f1-a65a-13c6847e7b0d",
      traps: [
        {
          title: "Checking one side",
          body: "One side may match the given value while the other does not. Always test both.",
        },
        {
          title: "Only for part of the line",
          body: "A break at one point does not mean continuity holds only on one side of it. Read such options with care.",
        },
        {
          title: "Sign of the modulus",
          body: "On the left of the zero, the modulus changes the sign of every term inside it. Carry it into the denominator.",
        },
      ],
    },
  ],
};
