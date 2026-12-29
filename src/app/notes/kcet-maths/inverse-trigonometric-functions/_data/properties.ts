import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_IT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties and Simplification",
  title: "Properties and Simplification",
  oneLineDefinition:
    "Using the complementary pair, reading values from a triangle, and simplifying with half angles, double angles and differences.",
  whyItMatters:
    "6 questions, 2 of them from 2023 and 2 from 2026. Give the inverse a name such as t, and it becomes an ordinary angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmit-pair",
      name: "The complementary pair and triangle values",
      intuition:
        "In a right triangle the two acute angles add up to \\(90^\\circ\\), and the sine of one is the cosine of the other. So \\(\\sin^{-1}x\\) and \\(\\cos^{-1}x\\) always add up to \\(\\dfrac\\pi2\\).",
      definition:
        "- \\(\\sin^{-1}x+\\cos^{-1}x=\\dfrac\\pi2\\). The same holds for \\(\\tan^{-1},\\cot^{-1}\\) and for \\(\\sec^{-1},\\operatorname{cosec}^{-1}\\).\n" +
        "- \\(\\sin^{-1}x+\\sin^{-1}y=\\dfrac\\pi2\\) gives \\(x^2+y^2=1\\).\n" +
        "- \\(\\sec^2(\\tan^{-1}a)=1+a^2\\) and \\(\\operatorname{cosec}^2(\\cot^{-1}b)=1+b^2\\).\n" +
        "- \\(\\cos(\\sin^{-1}x)=\\sqrt{1-x^2}\\).",
      visualizationSlug: "jee-inverse-trig-triangles",
      formula: {
        label: "Complementary pair",
        latex: "\\sin^{-1}x+\\cos^{-1}x=\\dfrac\\pi2",
      },
      authoredExample: {
        prompt: "\\(4\\sin^{-1}x+\\cos^{-1}x=\\pi\\). Find \\(x\\).",
        steps: [
          "\\(3\\sin^{-1}x+\\dfrac\\pi2=\\pi\\).",
          "\\(\\sin^{-1}x=\\dfrac\\pi6\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sec^2(\\tan^{-1}4)+\\operatorname{cosec}^2(\\cot^{-1}5)\\).",
        steps: [
          "\\(1+16\\) and \\(1+25\\).",
        ],
        answer: "43",
      },
      practiceSet: [
        { prompt: "\\(\\sin^{-1}0.7+\\cos^{-1}0.7\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\sin\\left(\\cos^{-1}\\dfrac35\\right)\\)?", answer: "\\(\\dfrac45\\)" },
        { prompt: "\\(\\tan\\left(\\sin^{-1}\\dfrac{5}{13}\\right)\\)?", answer: "\\(\\dfrac{5}{12}\\)" },
        { prompt: "\\(\\tan^{-1}2+\\cot^{-1}2\\)?", answer: "\\(\\dfrac\\pi2\\)" },
      ],
      pyqExampleId: "df075a50-6ba3-48a4-bdb5-690327b4629f",
      traps: [
        {
          title: "Square asked",
          body: "From \\(x=\\sqrt{1-y^2}\\) the question wants \\(x^2=1-y^2\\). The option with the root is the value of \\(x\\).",
        },
        {
          title: "No need to find the angle",
          body: "\\(\\tan^{-1}2\\) is not a standard angle. Use \\(\\sec^2t=1+\\tan^2t\\) and it never has to be found.",
        },
        {
          title: "One letter only",
          body: "Replace \\(\\cos^{-1}x\\) by \\(\\dfrac\\pi2-\\sin^{-1}x\\) at once. Then the given equation has one unknown. KEA left the 2024 question of this kind out of the marks as outside the syllabus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmit-simplify",
      name: "Half angles, double angles and series",
      intuition:
        "\\(\\dfrac{a-b}{1+ab}\\) is the tangent of a difference. So \\(\\tan^{-1}\\dfrac{a-b}{1+ab}\\) splits into \\(\\tan^{-1}a-\\tan^{-1}b\\). In a long sum the middle terms then cancel in pairs.",
      definition:
        "- \\(\\tan^{-1}a-\\tan^{-1}b=\\tan^{-1}\\dfrac{a-b}{1+ab}\\) for positive \\(a,b\\).\n" +
        "- \\(2\\tan^{-1}a=\\sin^{-1}\\dfrac{2a}{1+a^2}=\\cos^{-1}\\dfrac{1-a^2}{1+a^2}=\\tan^{-1}\\dfrac{2a}{1-a^2}\\) for \\(0<a<1\\).\n" +
        "- \\(\\sqrt{1\\pm\\sin x}=\\cos\\dfrac x2\\pm\\sin\\dfrac x2\\) for \\(0<x<\\dfrac\\pi2\\).\n" +
        "- \\(\\cot^{-1}(-u)=\\pi-\\cot^{-1}u\\) and \\(\\cos^{-1}(-u)=\\pi-\\cos^{-1}u\\).",
      formula: {
        label: "Splitting a term of the series",
        latex: "\\tan^{-1}\\dfrac{1}{1+k(k+1)}=\\tan^{-1}(k+1)-\\tan^{-1}k",
      },
      authoredExample: {
        prompt: "Find \\(\\tan^{-1}\\dfrac{2}{1+1\\cdot3}+\\tan^{-1}\\dfrac{2}{1+3\\cdot5}+\\tan^{-1}\\dfrac{2}{1+5\\cdot7}\\).",
        steps: [
          "Each term is \\(\\tan^{-1}(\\text{larger})-\\tan^{-1}(\\text{smaller})\\).",
          "The sum is \\(\\tan^{-1}7-\\tan^{-1}1\\).",
          "\\(\\dfrac{7-1}{1+7}\\).",
        ],
        answer: "\\(\\tan^{-1}\\dfrac34\\)",
      },
      selfCheckExample: {
        prompt: "\\(0<a<1\\). Simplify \\(\\cos^{-1}\\dfrac{1-a^2}{1+a^2}-\\sin^{-1}\\dfrac{2a}{1+a^2}\\).",
        steps: [
          "Both are \\(2\\tan^{-1}a\\).",
        ],
        answer: "0",
      },
      practiceSet: [
        { prompt: "\\(\\tan^{-1}\\dfrac12+\\tan^{-1}\\dfrac13\\)?", answer: "\\(\\dfrac\\pi4\\)" },
        { prompt: "\\(\\cot^{-1}(-1)\\)?", answer: "\\(\\dfrac{3\\pi}{4}\\)" },
        { prompt: "\\(\\cos^{-1}\\left(-\\dfrac12\\right)\\)?", answer: "\\(\\dfrac{2\\pi}{3}\\)" },
        { prompt: "\\(2\\tan^{-1}\\dfrac13\\) as one \\(\\tan^{-1}\\)?", answer: "\\(\\tan^{-1}\\dfrac34\\)" },
      ],
      pyqExampleId: "9aa65e49-5db7-4ba4-9379-f985bbcf0108",
      traps: [
        {
          title: "Minus inside, pi outside",
          body: "\\(\\cot^{-1}(-\\cot\\dfrac x2)\\) is \\(\\pi-\\dfrac x2\\), because the range of \\(\\cot^{-1}\\) is \\((0,\\pi)\\). The option \\(\\dfrac x2\\) loses the sign.",
        },
        {
          title: "Check the series with one term",
          body: "For \\(n=1\\) the sum is \\(\\tan^{-1}\\dfrac13\\). Only \\(\\dfrac n{n+2}\\) gives \\(\\dfrac13\\), so one test settles the question.",
        },
        {
          title: "Two terms, twice the angle",
          body: "The left side is \\(2\\tan^{-1}a+2\\tan^{-1}a=4\\tan^{-1}a\\), and the right side is \\(2\\tan^{-1}x\\). So \\(\\tan^{-1}x\\) is \\(2\\tan^{-1}a\\), not \\(\\tan^{-1}a\\).",
        },
      ],
    },
  ],
};
