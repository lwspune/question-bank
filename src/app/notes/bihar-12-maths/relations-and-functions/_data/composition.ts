import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_RF_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Composition and Invertible Functions",
  title: "Composition and Invertible Functions",
  oneLineDefinition:
    "fog means apply g first and then f; a bijection has an inverse, found by solving y = f(x) for x.",
  whyItMatters:
    "4 questions: 1 in 2024, 1 in 2025 and 2 in 2026, two MCQs and two 2-mark answers. The inverse of 3x − 4 (2025) and of 3x − 5 (2026) were MCQs with the same option pattern. The 2-mark answers find fog and gof for 8x³ and x^(1/3) (2024) and prove fof(x) = x for (3 − x³)^(1/3) (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmrf-compose",
      name: "Composition of functions",
      intuition:
        "Read fog from the right: g acts on x first, and f acts on the result. Swapping the order usually gives a different function.",
      definition:
        "- \\((f \\circ g)(x) = f(g(x))\\) and \\((g \\circ f)(x) = g(f(x))\\).\n" +
        "- In general \\(f \\circ g \\neq g \\circ f\\).\n" +
        "- Substitute the whole inner expression wherever x appears in the outer function.\n" +
        "- If \\(f \\circ f(x) = x\\), f is its own inverse.",
      formula: {
        label: "Composition",
        latex: "(f \\circ g)(x) = f\\big(g(x)\\big)",
      },
      authoredExample: {
        prompt: "\\(f(x) = x^2\\) and \\(g(x) = x + 1\\). Find fog and gof.",
        steps: [
          "\\(fog(x) = f(x + 1) = (x + 1)^2\\).",
          "\\(gof(x) = g(x^2) = x^2 + 1\\).",
        ],
        answer: "\\(fog(x) = (x + 1)^2\\), \\(gof(x) = x^2 + 1\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x) = 2x\\) and \\(g(x) = x - 5\\). Find \\(fog(x)\\).",
        steps: ["\\(f(x - 5)\\)."],
        answer: "\\(2x - 10\\)",
      },
      practiceSet: [
        { prompt: "Show that \\(f(x) = \\dfrac{1}{x}\\), \\(x \\neq 0\\), satisfies \\(fof(x) = x\\).", answer: "\\(f\\left(\\dfrac{1}{x}\\right) = x\\)" },
        { prompt: "\\(f(x) = \\sin x\\), \\(g(x) = 2x\\). Find gof and fog.", answer: "\\(gof = 2\\sin x\\), \\(fog = \\sin 2x\\)" },
      ],
      pyqExampleId: "662a505f-2a9a-4216-8f61-b1f089458608",
      traps: [
        {
          title: "Applying f first in fog",
          body: "fog applies g first. For \\(f = 8x^3\\), \\(g = x^{1/3}\\): \\(fog = 8x\\) and \\(gof = 2x\\). Swapping the order swaps the answers.",
        },
        {
          title: "Cube root of 8x³",
          body: "\\((8x^3)^{1/3} = 2x\\): the cube root reaches the 8 as well as the \\(x^3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmrf-inverse",
      name: "Finding the inverse",
      intuition:
        "The inverse undoes f. Write y = f(x), solve for x, and rename the variable: each step of f is reversed in the opposite order.",
      definition:
        "- f has an inverse only if it is a **bijection**.\n" +
        "- Put \\(y = f(x)\\), solve for x in terms of y, then write \\(f^{-1}(x)\\).\n" +
        "- Check: \\(f(f^{-1}(x)) = x\\).\n" +
        "- For \\(f(x) = ax + b\\): \\(f^{-1}(x) = \\dfrac{x - b}{a}\\).",
      formula: {
        label: "Inverse of a linear function",
        latex: "f(x) = ax + b \\;\\Rightarrow\\; f^{-1}(x) = \\frac{x - b}{a}",
      },
      authoredExample: {
        prompt: "Find the inverse of \\(f(x) = 4x + 7\\) on R.",
        steps: [
          "\\(y = 4x + 7\\), so \\(x = \\dfrac{y - 7}{4}\\).",
          "Rename y as x.",
        ],
        answer: "\\(f^{-1}(x) = \\dfrac{x - 7}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find the inverse of \\(f(x) = 2x - 1\\).",
        steps: ["\\(x = \\dfrac{y + 1}{2}\\)."],
        answer: "\\(f^{-1}(x) = \\dfrac{x + 1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the inverse of \\(f(x) = \\dfrac{x + 2}{6}\\).", answer: "\\(6x - 2\\)" },
        { prompt: "Find the inverse of \\(f(x) = x^3 + 1\\) on R.", answer: "\\((x - 1)^{1/3}\\)" },
      ],
      pyqExampleId: "f0f3493b-66a7-4edc-bf3a-dc64bbbb52ae",
      traps: [
        {
          title: "Reversing in the wrong order",
          body: "f multiplies by 3, then subtracts 5. The inverse adds 5 first, then divides by 3: \\(\\dfrac{1}{3}(x + 5)\\), not \\(\\dfrac{1}{3}x + 5\\) or \\(\\dfrac{1}{3}(x - 5)\\).",
        },
        {
          title: "Sign of the constant",
          body: "Moving \\(-5\\) across gives \\(+5\\). The option \\(\\dfrac{1}{3}(x - 5)\\) keeps the old sign.",
        },
      ],
    },
  ],
};
