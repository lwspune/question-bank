import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_CD_CHAIN_NOTE: SubtopicNote = {
  subtopicName: "Differentiability and the Chain Rule",
  title: "Differentiability, Corners and the Chain Rule",
  oneLineDefinition:
    "A function is differentiable at a point when its left hand and right hand derivatives there are finite and equal; a function of a function is differentiated by the chain rule, outer layer first.",
  whyItMatters:
    "4 questions. Three are short: the 2023 fill in the blank for the derivative of cos √x, the 2025 very short answer differentiating 1/√(2x + 3), and the 2025 written question that finds the derivative of (1 + x)(1 − x) and then f′(1). The fourth is a long answer of the 2020 paper: examine where |x − 1| + 2|x − 2| + 3|x − 3| is continuous and differentiable at x = 1, 2 and 3.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmcd-corner",
      name: "Left and right derivatives at a corner",
      intuition:
        "A modulus such as |x − a| has a sharp corner at x = a. The graph is joined up there, but its slope changes suddenly. At a corner the slope from the left and the slope from the right are different numbers, so there is no single derivative.",
      definition:
        "- f is differentiable at c if \\(\\lim_{h \\to 0}\\dfrac{f(c + h) - f(c)}{h}\\) exists: the left hand derivative (\\(h \\to 0^-\\)) and the right hand derivative (\\(h \\to 0^+\\)) are finite and equal.\n" +
        "- Every differentiable function is continuous, but a continuous function need not be differentiable.\n" +
        "- **A sum of moduli:** mark the points where each bracket becomes zero. On each interval between them, open every modulus with its sign: \\(|x - a| = x - a\\) for \\(x \\ge a\\) and \\(a - x\\) for \\(x < a\\).\n" +
        "- On each interval the function is then a straight line or a simple formula, and its slope there gives the one-sided derivative at the ends of that interval.\n" +
        "- Joined at a point but with different slopes on the two sides means continuous there, but not differentiable.",
      formula: {
        label: "Left and right derivatives",
        latex:
          "Lf'(c) = \\lim_{h \\to 0^-}\\frac{f(c + h) - f(c)}{h}, \\qquad Rf'(c) = \\lim_{h \\to 0^+}\\frac{f(c + h) - f(c)}{h}",
      },
      authoredExample: {
        prompt: "Examine the continuity and differentiability of \\(f(x) = |x + 2| + |x - 1|\\) at \\(x = -2\\) and \\(x = 1\\).",
        steps: [
          "For \\(x < -2\\): \\(f(x) = -(x + 2) - (x - 1) = -2x - 1\\), slope \\(-2\\).",
          "For \\(-2 \\le x < 1\\): \\(f(x) = (x + 2) - (x - 1) = 3\\), slope 0.",
          "For \\(x \\ge 1\\): \\(f(x) = (x + 2) + (x - 1) = 2x + 1\\), slope 2.",
          "Continuity: each modulus is continuous everywhere, so their sum is continuous at \\(-2\\) and at 1 (both pieces give 3 there).",
          "At \\(x = -2\\): \\(Lf' = -2\\), \\(Rf' = 0\\). At \\(x = 1\\): \\(Lf' = 0\\), \\(Rf' = 2\\).",
        ],
        answer: "f is continuous at \\(x = -2\\) and \\(x = 1\\), but differentiable at neither.",
      },
      selfCheckExample: {
        prompt: "Is \\(f(x) = |x - 4|\\) differentiable at \\(x = 4\\)?",
        steps: ["\\(\\dfrac{f(4 + h) - f(4)}{h} = \\dfrac{|h|}{h}\\), which is 1 for \\(h > 0\\) and \\(-1\\) for \\(h < 0\\)."],
        answer: "No: the one-sided derivatives are \\(-1\\) and 1.",
      },
      practiceSet: [
        {
          prompt: "Is \\(f(x) = x^2 + |x - 3|\\) differentiable at \\(x = 3\\)?",
          answer: "No: the left hand derivative is \\(6 - 1 = 5\\) and the right hand derivative is \\(6 + 1 = 7\\)",
        },
        {
          prompt: "Write \\(f(x) = 2|x| + |x - 5|\\) without modulus signs for \\(0 \\le x < 5\\).",
          answer: "\\(2x + (5 - x) = x + 5\\)",
        },
      ],
      pyqExampleId: "deb6a6e4-e7e0-4069-b53c-fe46f5f33ac9",
      traps: [
        {
          title: "Proving only continuity",
          body: "A modulus function is continuous at its corner, so continuity is only half the answer. You must also show that the two one-sided derivatives are different.",
        },
        {
          title: "Opening a modulus with the wrong sign",
          body: "\\(|x - a|\\) equals \\(x - a\\) only when \\(x \\ge a\\); to the left of a it is \\(a - x\\). One wrong sign gives a wrong slope on that interval and wrong conclusions at both of its ends.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmcd-layers",
      name: "The chain rule, layer by layer",
      intuition:
        "A composite function is a function of a function: the square root of something, or the cosine of something. Differentiate the outside as if the inside were a single letter, then multiply by the derivative of the inside. Each layer adds one factor.",
      definition:
        "- **Chain rule:** if \\(y = f(t)\\) and \\(t = u(x)\\), then \\(\\dfrac{dy}{dx} = \\dfrac{dy}{dt}\\cdot\\dfrac{dt}{dx}\\).\n" +
        "- Peel the layers from the outside in, and write one factor for each layer.\n" +
        "- A root or a reciprocal is a power: \\(\\sqrt{u} = u^{1/2}\\) and \\(\\dfrac{1}{u^n} = u^{-n}\\). Then \\(\\dfrac{d}{dx}u^n = n\\,u^{n-1}\\dfrac{du}{dx}\\).\n" +
        "- A product can be multiplied out first when that is shorter, or done with the product rule \\((uv)' = u'v + uv'\\).\n" +
        "- 'Hence find \\(f'(a)\\)' means: find \\(f'(x)\\) first, then put \\(x = a\\).",
      formula: {
        label: "A power of a function",
        latex: "\\frac{d}{dx}[u(x)]^n = n\\,[u(x)]^{n-1}\\,u'(x)",
      },
      authoredExample: {
        prompt: "Differentiate \\(\\sin^3(2x + 1)\\) with respect to x.",
        steps: [
          "Outer layer, the cube: \\(3\\sin^2(2x + 1)\\).",
          "Middle layer, the sine: \\(\\cos(2x + 1)\\).",
          "Inner layer, \\(2x + 1\\): 2.",
          "Multiply the three factors.",
        ],
        answer: "\\(6\\sin^2(2x + 1)\\cos(2x + 1)\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\tan(x^2 + 1)\\).",
        steps: ["Outer: \\(\\sec^2(x^2 + 1)\\). Inner: \\(2x\\)."],
        answer: "\\(2x\\sec^2(x^2 + 1)\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(f'(x)\\) for \\(f(x) = x^2(3 - x)\\), and hence find \\(f'(1)\\).",
          answer: "\\(f(x) = 3x^2 - x^3\\), so \\(f'(x) = 6x - 3x^2\\) and \\(f'(1) = 3\\)",
        },
        {
          prompt: "Differentiate \\(\\cos^2 3x\\) with respect to x.",
          answer: "\\(2\\cos 3x\\cdot(-\\sin 3x)\\cdot 3 = -6\\sin 3x\\cos 3x\\), that is \\(-3\\sin 6x\\)",
        },
      ],
      pyqExampleId: "31b15046-76ad-4982-ad04-bcde9ae7c553",
      traps: [
        {
          title: "Leaving out the inner factor",
          body: "\\(\\dfrac{d}{dx}\\sin(4x^2) = 8x\\cos(4x^2)\\). Writing \\(\\cos(4x^2)\\) alone drops the derivative of the inside, and a fill in the blank answer is then wrong.",
        },
        {
          title: "The new power of a negative power",
          body: "For \\(u^{-1/3}\\) the new power is \\(-\\dfrac{1}{3} - 1 = -\\dfrac{4}{3}\\). Always subtract 1 from the power; moving towards zero is the usual slip.",
        },
        {
          title: "Multiplying the derivatives of a product",
          body: "\\(\\dfrac{d}{dx}(x\\sin x)\\) is \\(\\sin x + x\\cos x\\), not \\(1\\cdot\\cos x\\). The derivative of a product is \\(u'v + uv'\\), never \\(u'v'\\).",
        },
      ],
    },
  ],
};
