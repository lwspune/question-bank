import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_IT_TRIANGLE_NOTE: SubtopicNote = {
  subtopicName: "Ratios of an Inverse Function",
  title: "Ratios of an Inverse Function",
  oneLineDefinition:
    "Drawing a right triangle for the angle, and using the double angle formulas.",
  whyItMatters:
    "9 questions, 8 of them EASY. Name the angle, then read every other ratio from one triangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemit-read",
      name: "One ratio from another",
      intuition:
        "\\(\\cot^{-1}\\dfrac{7}{24}\\) is just an angle whose cotangent is \\(\\dfrac{7}{24}\\). Two sides are known, so the third side gives every ratio.",
      definition:
        "- Put \\(\\theta\\) = the inverse function and draw the triangle.\n" +
        "- \\(\\sec\\theta=\\dfrac{1}{\\cos\\theta}\\), so \\(\\sec(\\cos^{-1}x)=\\dfrac1x\\).\n" +
        "- \\(\\sec^2\\theta=1+\\tan^2\\theta\\) avoids the triangle.\n" +
        "- For a negative value inside \\(\\cos^{-1}\\), \\(\\theta\\) is obtuse: sine is positive, tangent is negative.",
      visualizationSlug: "jee-inverse-trig-triangles",
      formula: {
        label: "Cosine of an inverse sine",
        latex: "\\cos(\\sin^{-1}x)=\\sqrt{1-x^2}",
      },
      authoredExample: {
        prompt: "Find \\(\\sin\\left(\\tan^{-1}\\dfrac{8}{15}\\right)\\).",
        steps: [
          "Opposite 8, adjacent 15, hypotenuse 17.",
        ],
        answer: "\\(\\dfrac{8}{17}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cot\\left(\\cos^{-1}\\left(-\\dfrac{5}{13}\\right)\\right)\\).",
        steps: [
          "\\(\\theta\\) is obtuse, \\(\\sin\\theta=\\dfrac{12}{13}\\).",
          "\\(\\cot\\theta=\\dfrac{-5}{12}\\).",
        ],
        answer: "\\(-\\dfrac{5}{12}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cos\\left(\\sin^{-1}\\dfrac45\\right)\\)?", answer: "\\(\\dfrac35\\)" },
        { prompt: "\\(\\sec^2(\\tan^{-1}6)\\)?", answer: "37" },
        { prompt: "\\(\\sin(\\cos^{-1}0)\\)?", answer: "1" },
        { prompt: "\\(\\tan\\left(\\sin^{-1}\\dfrac{1}{\\sqrt{10}}\\right)\\)?", answer: "\\(\\dfrac13\\)" },
      ],
      pyqExampleId: "cf6a3748-4ea3-43a8-8226-5c815b3ade8d",
      traps: [
        {
          title: "Sign in the second quadrant",
          body: "A triangle gives only positive lengths. For \\(\\cos^{-1}\\) of a negative number add the minus to the tangent. KEAM printed both signs.",
        },
        {
          title: "Which way up?",
          body: "\\(\\tan\\theta=\\dfrac{\\sin\\theta}{\\cos\\theta}\\). The upside-down fraction is a common wrong option, so check which side is opposite.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemit-double",
      name: "Twice an inverse function",
      intuition:
        "Twice an inverse function is a double angle. Choose the form of the double angle formula that uses the ratio you already have.",
      definition:
        "- \\(\\sin(2\\sin^{-1}x)=2x\\sqrt{1-x^2}\\).\n" +
        "- \\(\\cos(2\\sin^{-1}x)=1-2x^2\\) and \\(\\cos(2\\cos^{-1}x)=2x^2-1\\).\n" +
        "- \\(2\\tan^{-1}x=\\tan^{-1}\\dfrac{2x}{1-x^2}\\) for \\(|x|<1\\).\n" +
        "- \\(\\cos(2\\tan^{-1}x)=\\dfrac{1-x^2}{1+x^2}\\) and \\(\\sin(2\\tan^{-1}x)=\\dfrac{2x}{1+x^2}\\).",
      formula: {
        label: "Double angle with an inverse sine",
        latex: "\\cos(2\\sin^{-1}x)=1-2x^2",
      },
      authoredExample: {
        prompt: "Find \\(\\sin\\left(2\\tan^{-1}\\dfrac13\\right)\\).",
        steps: [
          "\\(\\dfrac{2x}{1+x^2}=\\dfrac{2/3}{10/9}\\).",
        ],
        answer: "\\(\\dfrac35\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\cos(2\\cos^{-1}a)=\\dfrac{7}{25}\\) and \\(a>0\\). Find \\(a\\).",
        steps: [
          "\\(2a^2-1=\\dfrac{7}{25}\\), so \\(a^2=\\dfrac{16}{25}\\).",
        ],
        answer: "\\(\\dfrac45\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cos\\left(2\\sin^{-1}\\dfrac14\\right)\\)?", answer: "\\(\\dfrac78\\)" },
        { prompt: "\\(\\cos\\left(2\\tan^{-1}\\dfrac12\\right)\\)?", answer: "\\(\\dfrac35\\)" },
        { prompt: "\\(\\sin\\left(2\\cos^{-1}\\dfrac{5}{13}\\right)\\)?", answer: "\\(\\dfrac{120}{169}\\)" },
        { prompt: "\\(\\tan\\left(2\\tan^{-1}\\dfrac14\\right)\\)?", answer: "\\(\\dfrac{8}{15}\\)" },
      ],
      pyqExampleId: "dc96d28f-9c30-490e-af90-94f8b6d1f6ff",
      traps: [
        {
          title: "Stop at the right quantity",
          body: "From \\(\\cos2\\theta=\\dfrac{7}{25}=\\dfrac x5\\), \\(x=\\dfrac75\\). KEAM also printed \\(\\dfrac{7}{25}\\).",
        },
        {
          title: "Twice the sine is not the sine of twice",
          body: "\\(\\sin(2\\sin^{-1}x)\\) is not \\(2x\\). The factor \\(\\sqrt{1-x^2}\\) is needed.",
        },
      ],
    },
  ],
};
