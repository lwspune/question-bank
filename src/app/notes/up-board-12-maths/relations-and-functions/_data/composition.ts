import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_RF_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Composition and Invertible Functions",
  title: "Composition and Inverse of Functions",
  oneLineDefinition:
    "gof means apply f first and then g; a function has an inverse exactly when it is one-one and onto, and the inverse undoes it.",
  whyItMatters:
    "10 questions, none in 2024: 1 in 2023, 5 in 2025 and 4 in 2026. The pair f(x) = cos x and g(x) = 3x² was set 4 times (once more with 3x³), asking for gof, fog or a proof that gof ≠ fog. An MCQ asked fof for (3 − x³)^(1/3) in 2025 and for (5 − x⁵)^(1/5) in 2026. The rest are one each: the inverse of 4x + 3 on N in 2025, R⁻¹ o R⁻¹ for a listed relation in 2025, and an identity for f(x) = x + 1/x in 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmrf-gof",
      name: "Composing two functions",
      intuition:
        "gof is a two-step machine: x goes into f, and what comes out goes into g. Read it from the right, the function next to x acts first. Swapping the order usually changes the result, because squaring a cosine is not the cosine of a square.",
      definition:
        "- \\((gof)(x) = g(f(x))\\): put \\(f(x)\\) **into** g wherever g has x.\n" +
        "- \\((fog)(x) = f(g(x))\\). In general \\(gof \\ne fog\\); to prove it, show they differ at one x.\n" +
        "- \\(fof\\) is f applied twice. For \\(f(x) = (a - x^{n})^{1/n}\\): \\(f(f(x)) = \\left(a - (a - x^{n})\\right)^{1/n} = x\\).\n" +
        "- **Substitution:** to evaluate \\(f(x^3)\\) or \\(f(1/x)\\), replace every x in the formula by that expression.",
      formula: {
        label: "Composite function",
        latex: "(gof)(x) = g(f(x)), \\qquad (fog)(x) = f(g(x))",
      },
      authoredExample: {
        prompt: "\\(f(x) = \\sin x\\) and \\(g(x) = 2x^2\\) on R. Find gof and fog.",
        steps: [
          "\\(gof(x) = g(\\sin x) = 2\\sin^2 x\\).",
          "\\(fog(x) = f(2x^2) = \\sin(2x^2)\\).",
        ],
        answer: "gof(x) = 2 sin²x; fog(x) = sin(2x²)",
      },
      selfCheckExample: {
        prompt: "\\(f(x) = 3x + 2\\). Find fof(x).",
        steps: ["\\(f(3x + 2) = 3(3x + 2) + 2\\)."],
        answer: "9x + 8",
      },
      practiceSet: [
        { prompt: "f(x) = x + 2, g(x) = x². Find gof(1) and fog(1).", answer: "gof(1) = 9; fog(1) = 3" },
        { prompt: "f(x) = x − 1/x. Find f(1/x) in terms of f(x).", answer: "f(1/x) = 1/x − x = −f(x)" },
      ],
      pyqExampleId: "3db54468-5ccc-4da8-8aa9-32142aac672c",
      traps: [
        {
          title: "Applying the functions in the wrong order",
          body: "In gof the function written next to x, f, acts first. Write g(f(x)) before simplifying.",
        },
        {
          title: "cos²x and cos(x²)",
          body: "3cos²x means (cos x)² times 3; cos(3x²) is a cosine of a square. They are different functions, which is exactly why gof ≠ fog here.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmrf-inverse",
      name: "Invertible functions and inverse relations",
      intuition:
        "An inverse runs a function backwards. That needs every output to come from exactly one input (one-one) and every target to be reached (onto). To find it, solve y = f(x) for x. For a relation there is no such condition: the inverse just reverses every pair.",
      definition:
        "- f is **invertible** if and only if it is **one-one and onto**.\n" +
        "- To find \\(f^{-1}\\): put \\(y = f(x)\\), solve for x, then \\(f^{-1}(y)\\) is that expression.\n" +
        "- Check: \\(f^{-1}of = I_X\\) and \\(fof^{-1} = I_Y\\).\n" +
        "- When the codomain Y is defined as the set of all values \\(f(x)\\), f is onto by construction; only one-one needs proof.\n" +
        "- **Inverse relation:** \\(R^{-1} = \\{(b, a) : (a, b) \\in R\\}\\). For a composition \\(SoR\\), \\((a, c)\\) is in it when \\((a, b) \\in R\\) and \\((b, c) \\in S\\) for some b.",
      formula: {
        label: "Inverse of a function",
        latex: "y = f(x) \\Rightarrow x = f^{-1}(y), \\qquad f^{-1}of = I_X, \\quad fof^{-1} = I_Y",
      },
      authoredExample: {
        prompt: "Show \\(f : R \\to R\\), \\(f(x) = 3x - 2\\), is invertible and find \\(f^{-1}\\).",
        steps: [
          "One-one: \\(3x_1 - 2 = 3x_2 - 2 \\Rightarrow x_1 = x_2\\). Onto: \\(x = \\dfrac{y + 2}{3}\\) is real for every real y.",
          "So \\(f^{-1}(y) = \\dfrac{y + 2}{3}\\).",
        ],
        answer: "f⁻¹(y) = (y + 2)/3",
      },
      selfCheckExample: {
        prompt: "\\(R = \\{(1, 2), (2, 5), (3, 2)\\}\\). Write \\(R^{-1}\\).",
        steps: ["Reverse each pair."],
        answer: "{(2, 1), (5, 2), (2, 3)}",
      },
      practiceSet: [
        { prompt: "Is f : R → R, f(x) = x² invertible?", answer: "No: it is not one-one (f(1) = f(−1))" },
        { prompt: "R = {(1, 2), (2, 3)}. Find R o R.", answer: "{(1, 3)}" },
      ],
      pyqExampleId: "cdefba32-a1cf-4d69-845f-a6b0fe0c3fa5",
      traps: [
        {
          title: "Finding f⁻¹ without proving f invertible",
          body: "Solving for x gives a formula, but the question asks you to prove invertibility first: one-one and onto, then the inverse.",
        },
      ],
    },
  ],
};
