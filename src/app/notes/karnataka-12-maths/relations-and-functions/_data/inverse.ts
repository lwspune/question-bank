import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_RF_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Composition and Invertible Functions",
  title: "Composition and Invertible Functions",
  oneLineDefinition:
    "gof means apply f first and then g; a function is invertible exactly when it is one-one and onto, and its inverse takes each image back to its input.",
  whyItMatters:
    "3 questions, all 5-mark answers: 1 in 2024 (Q43) and 1 in each 2026 paper (Q39). Each asks you to show that a function is invertible and to find the inverse: 4x + 3 from N to its range Y (2024, the NCERT example), 4x + 3 on R (March 2026) and 10x + 7 on R (April 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamrf-inverse-r",
      name: "Invertible linear functions on R",
      intuition:
        "Composition is doing one function after another. An inverse runs a function backwards, taking each image to the one input it came from. That works only when no two inputs share an image (one-one) and every element of the co-domain is reached (onto).",
      definition:
        "- For \\(f : A \\to B\\) and \\(g : B \\to C\\), the **composition** \\(gof : A \\to C\\) is \\(gof(x) = g(f(x))\\): f acts first. In general \\(gof \\ne fog\\).\n" +
        "- \\(f : X \\to Y\\) is **invertible** if there is \\(g : Y \\to X\\) with \\(gof = I_X\\) and \\(fog = I_Y\\). Then g is the inverse, written \\(f^{-1}\\).\n" +
        "- f is invertible exactly when f is one-one and onto.\n" +
        "- A 5-mark answer: prove one-one, prove onto, say so f is invertible, then write \\(y = f(x)\\), solve for x, and state \\(f^{-1}\\).\n" +
        "- Checking \\(gof(x) = x\\) and \\(fog(y) = y\\) at the end confirms the inverse.",
      formula: {
        label: "Inverse",
        latex: "g \\circ f = I_X, \\qquad f \\circ g = I_Y, \\qquad g = f^{-1}",
      },
      authoredExample: {
        prompt:
          "Show that \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = 9 - 2x\\), is invertible and find \\(f^{-1}\\).",
        steps: [
          "One-one: \\(9 - 2x_1 = 9 - 2x_2\\) gives \\(-2x_1 = -2x_2\\), so \\(x_1 = x_2\\).",
          "Onto: for any real y, take \\(x = \\dfrac{9 - y}{2}\\), which is real. Then \\(f(x) = 9 - (9 - y) = y\\).",
          "f is one-one and onto, so f is invertible.",
          "From \\(y = 9 - 2x\\), \\(x = \\dfrac{9 - y}{2}\\), so \\(f^{-1}(y) = \\dfrac{9 - y}{2}\\).",
          "Check: \\(f^{-1}(f(x)) = \\dfrac{9 - (9 - 2x)}{2} = x\\).",
        ],
        answer: "\\(f^{-1}(x) = \\dfrac{9 - x}{2}\\)",
      },
      selfCheckExample: {
        prompt: "\\(f(x) = x - 6\\) and \\(g(x) = 5x\\) on R. Find \\(gof(x)\\) and \\(fog(x)\\).",
        steps: ["\\(gof(x) = g(x - 6)\\) and \\(fog(x) = f(5x)\\)."],
        answer: "\\(gof(x) = 5x - 30\\), \\(fog(x) = 5x - 6\\)",
      },
      practiceSet: [
        {
          prompt: "Find the inverse of \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = \\dfrac{x + 8}{3}\\).",
          answer: "\\(f^{-1}(x) = 3x - 8\\)",
        },
        {
          prompt: "Is \\(f : \\mathbb{R} \\to \\mathbb{R}\\), \\(f(x) = x^2 + 1\\), invertible?",
          answer: "No: \\(f(-2) = f(2) = 5\\), so f is not one-one",
        },
      ],
      pyqExampleId: "7d0cb79c-2ca1-4829-b51f-2b0226eca08d",
      traps: [
        {
          title: "Writing only the inverse",
          body: "The question says 'show that f is invertible'. Writing \\(f^{-1}\\) straight away misses the marks for one-one and onto. Prove both first, then find the inverse.",
        },
        {
          title: "Reading the inverse as a reciprocal",
          body: "\\(f^{-1}(x)\\) undoes f; it is not \\(\\dfrac{1}{f(x)}\\). For \\(f(x) = 9 - 2x\\), \\(f^{-1}(x) = \\dfrac{9 - x}{2}\\), while \\(\\dfrac{1}{f(x)} = \\dfrac{1}{9 - 2x}\\).",
        },
        {
          title: "Composing in the wrong order",
          body: "In gof, f acts first. With \\(f(x) = x + 2\\) and \\(g(x) = 6x\\), \\(gof(x) = 6x + 12\\) but \\(fog(x) = 6x + 2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamrf-inverse-range",
      name: "Inverse of a function onto its range",
      intuition:
        "A rule on N such as 'multiply and add' misses many natural numbers, so it is not onto N and has no inverse back from N. Shrink the co-domain to the set of values it actually reaches, its range Y, and the same rule becomes onto and invertible.",
      definition:
        "- If \\(f : \\mathbb{N} \\to \\mathbb{N}\\) is one-one but not onto, take \\(Y = \\{y \\in \\mathbb{N} : y = f(x) \\text{ for some } x \\in \\mathbb{N}\\}\\), the range of f.\n" +
        "- Then \\(f : \\mathbb{N} \\to Y\\) is onto by the definition of Y: every y in Y is \\(f(x)\\) for some x in N.\n" +
        "- Prove one-one by algebra as usual.\n" +
        "- The inverse is \\(g : Y \\to \\mathbb{N}\\), found by solving \\(y = f(x)\\) for x.\n" +
        "- Show \\(gof = I_{\\mathbb{N}}\\) and \\(fog = I_Y\\).",
      formula: {
        label: "Range as the co-domain",
        latex: "Y = \\{y \\in \\mathbb{N} : y = f(x) \\text{ for some } x \\in \\mathbb{N}\\}",
      },
      authoredExample: {
        prompt:
          "Let \\(f : \\mathbb{N} \\to Y\\), \\(f(x) = 5x - 2\\), where \\(Y = \\{y \\in \\mathbb{N} : y = 5x - 2 \\text{ for some } x \\in \\mathbb{N}\\}\\). Show that f is invertible and find its inverse.",
        steps: [
          "One-one: \\(5x_1 - 2 = 5x_2 - 2\\) gives \\(x_1 = x_2\\).",
          "Onto: by the definition of Y, every \\(y \\in Y\\) is \\(5x - 2\\) for some \\(x \\in \\mathbb{N}\\), and that x has image y.",
          "So f is one-one and onto, hence invertible.",
          "From \\(y = 5x - 2\\), \\(x = \\dfrac{y + 2}{5}\\). Define \\(g : Y \\to \\mathbb{N}\\), \\(g(y) = \\dfrac{y + 2}{5}\\).",
          "\\(gof(x) = \\dfrac{5x - 2 + 2}{5} = x\\) and \\(fog(y) = 5 \\cdot \\dfrac{y + 2}{5} - 2 = y\\).",
        ],
        answer: "\\(f^{-1}(y) = \\dfrac{y + 2}{5}\\), from Y to N",
      },
      selfCheckExample: {
        prompt: "Why is \\(f : \\mathbb{N} \\to \\mathbb{N}\\), \\(f(x) = 2x + 9\\), not invertible?",
        steps: ["Every image is at least \\(2 + 9 = 11\\)."],
        answer: "It is not onto: 1 has no pre-image in N",
      },
      practiceSet: [
        {
          prompt: "List the first three elements of Y, the range of \\(f : \\mathbb{N} \\to \\mathbb{N}\\), \\(f(x) = 6x + 1\\).",
          answer: "7, 13, 19",
        },
        {
          prompt:
            "\\(f : \\mathbb{N} \\to Y\\), \\(f(x) = x + 7\\), where \\(Y = \\{8, 9, 10, \\dots\\}\\). Write \\(f^{-1}\\).",
          answer: "\\(f^{-1}(y) = y - 7\\), from Y to N",
        },
      ],
      pyqExampleId: "c1d24705-04a8-45e8-a6d3-c06a662b4153",
      traps: [
        {
          title: "Giving the inverse the domain N",
          body: "For \\(f(x) = 5x - 2\\), the inverse \\(\\dfrac{y + 2}{5}\\) at \\(y = 1\\) is \\(\\dfrac{3}{5}\\), not a natural number. That is why the inverse goes from Y to N; write \\(g : Y \\to \\mathbb{N}\\), never \\(g : \\mathbb{N} \\to \\mathbb{N}\\).",
        },
        {
          title: "Saying 'onto' without the reason",
          body: "Onto here follows from how Y is defined, and the answer must say so in a line: every y in Y equals f(x) for some x in N. A bare 'f is onto' loses that step.",
        },
      ],
    },
  ],
};
