import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_RF_INVERTIBLE_NOTE: SubtopicNote = {
  subtopicName: "Composition and Invertible Functions",
  title: "Composition and Invertible Functions",
  oneLineDefinition:
    "gof means apply f first and then g; a function is invertible exactly when it is one-one and onto, and its inverse undoes it.",
  whyItMatters:
    "1 question, a 2025 true or false part: if a function is invertible, must it be one-one and onto? The answer is true. The page is short, but the same fact settles any question on whether a function has an inverse.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmrf-invertible",
      name: "Composition and the invertible function",
      intuition:
        "Composition is doing one function after another. An inverse is a function that takes every image back to the one input it came from. That is only possible when no two inputs share an image (one-one) and every element of the co-domain is reached (onto).",
      definition:
        "- For \\(f : A \\to B\\) and \\(g : B \\to C\\), the **composition** \\(gof : A \\to C\\) is \\(gof(x) = g(f(x))\\): f acts first.\n" +
        "- In general \\(gof \\ne fog\\).\n" +
        "- \\(f : X \\to Y\\) is **invertible** if there is a function \\(g : Y \\to X\\) with \\(gof = I_X\\) and \\(fog = I_Y\\). Then g is the inverse of f, written \\(f^{-1}\\).\n" +
        "- If f is invertible, f must be one-one and onto; and if f is one-one and onto, f is invertible.\n" +
        "- To find \\(f^{-1}\\): write \\(y = f(x)\\), solve for x in terms of y, and check both compositions.",
      formula: {
        label: "Inverse",
        latex: "g \\circ f = I_X, \\qquad f \\circ g = I_Y, \\qquad g = f^{-1}",
      },
      authoredExample: {
        prompt:
          "Show that \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 5x - 8\\), is invertible and find \\(f^{-1}\\).",
        steps: [
          "Let \\(y = 5x - 8\\). Then \\(x = \\dfrac{y + 8}{5}\\), so define \\(g(y) = \\dfrac{y + 8}{5}\\).",
          "\\(gof(x) = g(5x - 8) = \\dfrac{5x - 8 + 8}{5} = x\\).",
          "\\(fog(y) = f\\left(\\dfrac{y + 8}{5}\\right) = (y + 8) - 8 = y\\).",
          "So \\(gof = I_{\\mathbb{R}}\\) and \\(fog = I_{\\mathbb{R}}\\), and f is invertible.",
        ],
        answer: "\\(f^{-1}(y) = \\dfrac{y + 8}{5}\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x) = x + 4\\) and \\(g(x) = 2x\\) on R. Find \\(gof(x)\\).",
        steps: ["\\(gof(x) = g(x + 4)\\)."],
        answer: "\\(2x + 8\\)",
      },
      practiceSet: [
        {
          prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^2\\), invertible?",
          answer: "No: \\(f(-5) = f(5)\\), so f is not one-one",
        },
        {
          prompt: "Find the inverse of \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = \\dfrac{x - 6}{2}\\).",
          answer: "\\(f^{-1}(x) = 2x + 6\\)",
        },
      ],
      pyqExampleId: "26c9fff2-fd9a-48f8-8a67-b1d32c029bcd",
      traps: [
        {
          title: "Applying the outer function first",
          body: "In \\(gof\\), f acts first and g acts on its result. With \\(f(x) = x + 7\\) and \\(g(x) = 3x\\), \\(gof(x) = 3x + 21\\) but \\(fog(x) = 3x + 7\\).",
        },
        {
          title: "Half the condition for an inverse",
          body: "Invertible needs one-one AND onto. A function that is one-one but not onto, such as \\(f(x) = 2x\\) on N, has no inverse from N to N, because 1 has no pre-image to go back to.",
        },
        {
          title: "Reading the inverse as a reciprocal",
          body: "\\(f^{-1}(x)\\) is the function that undoes f, not \\(\\dfrac{1}{f(x)}\\). For \\(f(x) = 5x - 8\\), \\(f^{-1}(x) = \\dfrac{x + 8}{5}\\), while \\(\\dfrac{1}{f(x)} = \\dfrac{1}{5x - 8}\\).",
        },
      ],
    },
  ],
};
