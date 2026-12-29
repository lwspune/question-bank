import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_RF_VALUES_NOTE: SubtopicNote = {
  subtopicName: "Function Values and Kinds of Functions",
  title: "Function Values and Kinds of Functions",
  oneLineDefinition:
    "Putting values into a function, going back to pre-images, and deciding whether a function is one-one, onto or a bijection.",
  whyItMatters:
    "5 questions, 4 of them EASY. Pick the right piece of the function before you put in the number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmrf-evaluate",
      name: "Values, unknown constants and pre-images",
      intuition:
        "\\(f(3)\\) means: write 3 wherever \\(x\\) stands. If the function comes in pieces, first ask which piece contains 3. A pre-image question runs backwards: which \\(x\\) gives this output?",
      definition:
        "- Piecewise function: read the condition first, then use only that formula.\n" +
        "- \\(f(x)=ax+b\\) with two known values: two equations, so \\(a\\) and \\(b\\) follow.\n" +
        "- Slope: \\(a=\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}\\).\n" +
        "- Pre-images of \\(k\\): all \\(x\\) in the domain with \\(f(x)=k\\). There may be none, one or many.",
      formula: {
        label: "Slope of a linear function",
        latex: "a=\\dfrac{f(x_2)-f(x_1)}{x_2-x_1}",
      },
      authoredExample: {
        prompt: "\\(f(x)=x^2+1\\) for \\(x\\le0\\), \\(f(x)=5-x\\) for \\(0<x\\le6\\) and \\(f(x)=4x\\) for \\(x>6\\). Find \\(f(-2)+f(5)+f(7)\\).",
        steps: [
          "\\(f(-2)=5\\).",
          "\\(f(5)=0\\).",
          "\\(f(7)=28\\).",
        ],
        answer: "33",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=ax+b\\), \\(f(1)=4\\) and \\(f(5)=-8\\). Find \\(a\\) and \\(b\\).",
        steps: [
          "\\(a=\\dfrac{-8-4}{4}=-3\\).",
          "\\(-3+b=4\\).",
        ],
        answer: "\\(a=-3\\), \\(b=7\\)",
      },
      practiceSet: [
        { prompt: "\\(f(x)=x^2-2\\) on \\(R\\). Pre-images of 23?", answer: "\\(\\{-5,5\\}\\)" },
        { prompt: "\\(f(x)=x^2\\) on \\(R\\). Pre-images of \\(-9\\)?", answer: "None" },
        { prompt: "\\(f(x)=6-2x\\). \\(f(-4)\\)?", answer: "14" },
        { prompt: "\\(f(x)=|x-3|\\). Pre-images of 0?", answer: "\\(\\{3\\}\\)" },
      ],
      pyqExampleId: "fe967cf1-e583-4204-8b52-45b426121975",
      traps: [
        {
          title: "The edge of a piece",
          body: "A value at the join belongs to the piece with \\(\\le\\) or \\(\\ge\\). At \\(x=3\\) in the 2022 question the rule was \\(x^2\\), not \\(2x\\).",
        },
        {
          title: "Two answers, in order",
          body: "\"Pre-images of 17 and \\(-3\\), respectively\" needs the set for 17 first and \\(\\phi\\) second. The exchanged pair was printed as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmrf-kinds",
      name: "One-one, onto and bijective",
      intuition:
        "One-one: no output is used twice. Onto: no element of the codomain is left out. A bijection does both, so it pairs the two sets off completely, and that needs equal sizes.",
      definition:
        "- \\(n(A)=m\\) and \\(n(B)=n\\). One-one functions: \\(^nP_m\\) if \\(m\\le n\\), otherwise 0.\n" +
        "- Bijections: \\(n!\\) if \\(m=n\\), otherwise 0.\n" +
        "- A function that only rises, or only falls, on an interval is one-one there.\n" +
        "- To show that a function is not one-one, find two inputs with the same output. The ends of the interval are the first place to look.",
      visualizationSlug: "function-mapping-diagram",
      formula: {
        label: "Bijections between finite sets",
        latex: "n!\\ \\text{ if }m=n,\\qquad0\\ \\text{ if }m\\ne n",
      },
      authoredExample: {
        prompt: "Is \\(h(x)=x^2-6x\\) one-one on \\([0,6]\\)?",
        steps: [
          "\\(h(0)=0\\).",
          "\\(h(6)=36-36=0\\).",
          "Two inputs have the same output.",
        ],
        answer: "No",
      },
      selfCheckExample: {
        prompt: "\\(n(A)=3\\) and \\(n(B)=5\\). How many one-one functions are there from \\(A\\) to \\(B\\), and how many bijections?",
        steps: [
          "\\(^5P_3=5\\cdot4\\cdot3\\).",
          "The sizes differ, so no bijection exists.",
        ],
        answer: "60 and 0",
      },
      practiceSet: [
        { prompt: "Bijections from a set of 4 elements to itself?", answer: "24" },
        { prompt: "One-one functions from 6 elements to 4 elements?", answer: "0" },
        { prompt: "Is \\(x^3\\) one-one on \\(R\\)?", answer: "Yes" },
        { prompt: "Is \\(|x|\\) one-one on \\(R\\)?", answer: "No" },
      ],
      pyqExampleId: "c14de46e-32bf-4aa2-b9d8-f32d84912d5b",
      traps: [
        {
          title: "Bijection or one-one",
          body: "With 7 and 8 elements there are \\(^8P_7\\) one-one functions, and that value was printed. Bijections were asked, so the answer is 0.",
        },
        {
          title: "A sum of one-one functions",
          body: "\\(\\sin x\\) and \\(\\cos x\\) are one-one on \\(\\left[0,\\dfrac\\pi2\\right]\\), but their sum is 1 at both ends. So the sum is not one-one.",
        },
      ],
    },
  ],
};
