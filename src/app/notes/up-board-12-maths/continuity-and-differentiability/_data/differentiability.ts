import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_CD_DIFFERENTIABILITY_NOTE: SubtopicNote = {
  subtopicName: "Differentiability and the Chain Rule",
  title: "Differentiability and the Chain Rule",
  oneLineDefinition:
    "f is differentiable at c when the left and right derivatives there are equal; differentiability implies continuity, and composite functions are differentiated by the chain rule.",
  whyItMatters:
    "9 questions: 2 in 2023 and 7 in 2024, none since. Five are about corners: |x| at 0 (twice in 2024), |x − 2| at 2 and |x + 2| at −2 (2023, the second with the proof that a differentiable function is continuous), and the sign-type function |x − 2|/(x − 2) in 2024. The other four are routine derivatives by the chain and quotient rules: sin mx, sin(x² + 5), cos(sin x²) and a quotient with eˣ cos x.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmcd-differentiable",
      name: "Differentiability, corners and continuity",
      intuition:
        "A derivative is the slope of the tangent. At a sharp corner, like the point of |x|, the slope from the left and the slope from the right disagree, so there is no single tangent and no derivative, even though the graph is unbroken there.",
      definition:
        "- **Left derivative** \\(Lf'(c) = \\lim_{h \\to 0^-}\\dfrac{f(c + h) - f(c)}{h}\\); **right derivative** with \\(h \\to 0^+\\).\n" +
        "- f is **differentiable at c** if both exist and are equal.\n" +
        "- For \\(|x|\\) at 0: \\(\\dfrac{|h|}{h} = -1\\) for \\(h < 0\\) and \\(+1\\) for \\(h > 0\\). Not differentiable, though continuous.\n" +
        "- **Theorem:** differentiable at c ⇒ continuous at c. Proof: \\(f(c + h) - f(c) = \\dfrac{f(c + h) - f(c)}{h}\\cdot h \\to f'(c)\\cdot 0 = 0\\).\n" +
        "- The converse is false: |x| is the standard counterexample.\n" +
        "- A function that is not continuous at c (like \\(\\dfrac{|x - 2|}{x - 2}\\) at 2) cannot be differentiable there.",
      formula: {
        label: "One-sided derivatives",
        latex: "Lf'(c) = \\lim_{h \\to 0^{-}} \\frac{f(c + h) - f(c)}{h}, \\qquad Rf'(c) = \\lim_{h \\to 0^{+}} \\frac{f(c + h) - f(c)}{h}",
      },
      authoredExample: {
        prompt: "Show that \\(f(x) = |x - 5|\\) is not differentiable at \\(x = 5\\).",
        steps: [
          "\\(\\dfrac{f(5 + h) - f(5)}{h} = \\dfrac{|h|}{h}\\).",
          "Left: \\(-1\\). Right: \\(+1\\). They differ.",
        ],
        answer: "Not differentiable at 5 (but continuous there)",
      },
      selfCheckExample: {
        prompt: "Is \\(f(x) = x|x|\\) differentiable at 0?",
        steps: ["\\(\\dfrac{h|h|}{h} = |h| \\to 0\\) from both sides."],
        answer: "Yes, f′(0) = 0",
      },
      practiceSet: [
        { prompt: "Can a function be continuous at a point but not differentiable there?", answer: "Yes, for example |x| at 0" },
        { prompt: "Can a function be differentiable at a point but not continuous there?", answer: "No" },
      ],
      pyqExampleId: "f4f0672c-9e39-4734-9285-ce0458a776d4",
      traps: [
        {
          title: "Concluding differentiable from continuous",
          body: "Continuity is necessary, not enough. Always compare the left and right derivatives at the point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-chain",
      name: "The chain, product and quotient rules",
      intuition:
        "A composite function is a function inside a function. Differentiate the outside one as if the inside were a single letter, then multiply by the derivative of the inside, and repeat inward until you reach x.",
      definition:
        "- **Chain rule:** \\(\\dfrac{d}{dx}f(g(x)) = f'(g(x))\\cdot g'(x)\\).\n" +
        "- Several layers: \\(\\dfrac{d}{dx}\\cos(\\sin x^2) = -\\sin(\\sin x^2)\\cdot\\cos x^2\\cdot 2x\\).\n" +
        "- **Product:** \\((uv)' = u'v + uv'\\). **Quotient:** \\(\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}\\).\n" +
        "- \\(\\dfrac{d}{dx}\\sin mx = m\\cos mx\\); \\(\\dfrac{d}{dx}\\sin(x^2 + k) = 2x\\cos(x^2 + k)\\).",
      formula: {
        label: "Chain rule",
        latex: "\\frac{d}{dx}\\,f(g(x)) = f'(g(x))\\,g'(x)",
      },
      authoredExample: {
        prompt: "Differentiate \\(\\sin(\\cos x^3)\\).",
        steps: [
          "Outside: \\(\\cos(\\cos x^3)\\). Middle: \\(-\\sin x^3\\). Inside: \\(3x^2\\).",
          "Multiply: \\(-3x^2\\sin x^3\\cos(\\cos x^3)\\).",
        ],
        answer: "−3x² sin x³ cos(cos x³)",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(\\cos(3x - 1)\\).",
        steps: ["\\(-\\sin(3x - 1)\\cdot 3\\)."],
        answer: "−3 sin(3x − 1)",
      },
      practiceSet: [
        { prompt: "Differentiate e^(x²).", answer: "2x e^(x²)" },
        { prompt: "Differentiate x/(1 + x).", answer: "1/(1 + x)²" },
      ],
      pyqExampleId: "a079e96f-91e6-4b8c-b671-1ce0d478204f",
      traps: [
        {
          title: "Stopping one layer early",
          body: "sin(x²) needs the 2x from x². Keep multiplying until the innermost function is x itself.",
        },
      ],
    },
  ],
};
