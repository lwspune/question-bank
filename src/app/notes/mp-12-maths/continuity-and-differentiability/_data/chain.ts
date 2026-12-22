import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_CD_CHAIN_NOTE: SubtopicNote = {
  subtopicName: "Differentiability and the Chain Rule",
  title: "Differentiability and the Chain Rule",
  oneLineDefinition:
    "A function is differentiable at a point when its slope from the left equals its slope from the right; a function inside a function is differentiated layer by layer.",
  whyItMatters:
    "4 questions: two true or false parts and two written answers. The true or false parts asked whether the derivative of sec²x is tan x (2025, false) and whether every differentiable function is continuous while the converse is not true (2026, true). The written answers differentiate sin(x²) with respect to x² (2023, an OR) and sin(cos x) with respect to x (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmcd-differentiable",
      name: "Differentiability at a point",
      intuition:
        "The derivative at c is the slope of the graph at c, found as a limit. It exists only when the slope worked out from the left and the slope worked out from the right are the same finite number.",
      definition:
        "- f is differentiable at c if \\(f'(c) = \\lim_{h \\to 0}\\dfrac{f(c + h) - f(c)}{h}\\) exists.\n" +
        "- In full: the left hand derivative (\\(h \\to 0^-\\)) and the right hand derivative (\\(h \\to 0^+\\)) are both finite and equal.\n" +
        "- A function differentiable at every point of an interval is differentiable in that interval.\n" +
        "- **Every differentiable function is continuous, but the converse is not true.** A corner, such as \\(|x|\\) at 0, is continuous but not differentiable.",
      formula: {
        label: "Derivative at a point",
        latex: "f'(c) = \\lim_{h \\to 0}\\frac{f(c + h) - f(c)}{h}",
      },
      authoredExample: {
        prompt:
          "Is \\(f(x) = \\begin{cases} x^2, & x \\le 1 \\\\ 2x - 1, & x > 1 \\end{cases}\\) differentiable at \\(x = 1\\)?",
        steps: [
          "\\(f(1) = 1^2 = 1\\).",
          "Left hand derivative: \\(\\lim_{h \\to 0^-}\\dfrac{(1 + h)^2 - 1}{h} = \\lim_{h \\to 0^-}(2 + h) = 2\\).",
          "Right hand derivative: \\(\\lim_{h \\to 0^+}\\dfrac{2(1 + h) - 1 - 1}{h} = \\lim_{h \\to 0^+}\\dfrac{2h}{h} = 2\\).",
          "Both one-sided derivatives equal 2.",
        ],
        answer: "Yes, f is differentiable at \\(x = 1\\), and \\(f'(1) = 2\\).",
      },
      selfCheckExample: {
        prompt: "Is \\(f(x) = x|x|\\) differentiable at \\(x = 0\\)?",
        steps: ["\\(\\dfrac{f(0 + h) - f(0)}{h} = \\dfrac{h|h|}{h} = |h|\\), which tends to 0 from both sides."],
        answer: "Yes, and \\(f'(0) = 0\\).",
      },
      practiceSet: [
        {
          prompt: "Find \\(f'(3)\\) from the definition for \\(f(x) = x^2\\).",
          answer: "\\(\\lim_{h \\to 0}\\dfrac{(3 + h)^2 - 9}{h} = \\lim_{h \\to 0}(6 + h) = 6\\)",
        },
        {
          prompt: "Is \\(f(x) = 3x + |x|\\) differentiable at \\(x = 0\\)?",
          answer: "No: the left hand derivative is 2 and the right hand derivative is 4",
        },
      ],
      pyqExampleId: "431b367d-1df5-4f73-9a7b-dc18f2f6d23b",
      traps: [
        {
          title: "Reading the statement backwards",
          body: "A true or false part may say 'every continuous function is differentiable'. That is false: \\(|x|\\) is continuous at 0 with no derivative there. The true statement goes from differentiable to continuous.",
        },
        {
          title: "Checking only one side",
          body: "Where two pieces join, find both one-sided derivatives. One side alone can look fine while the other gives a different slope.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmcd-chain",
      name: "The chain rule for a function inside a function",
      intuition:
        "Differentiate the outer function with the inside left as it is, then multiply by the derivative of the inside. Every layer adds one factor, so count the layers before you start.",
      definition:
        "- If \\(y = f(t)\\) and \\(t = u(x)\\), then \\(\\dfrac{dy}{dx} = \\dfrac{dy}{dt}\\cdot\\dfrac{dt}{dx}\\).\n" +
        "- Three layers give three factors: \\(\\dfrac{d}{dx}f(g(h(x))) = f'(g(h(x)))\\cdot g'(h(x))\\cdot h'(x)\\).\n" +
        "- A power of a function is a composite too: \\(\\sec^2 x = (\\sec x)^2\\), so its derivative is \\(2\\sec x\\cdot\\sec x\\tan x\\).\n" +
        "- To differentiate with respect to the inside function itself, stop after the outer layer: \\(\\dfrac{d}{dt}f(t) = f'(t)\\). In general the derivative of u with respect to v is \\(\\dfrac{du/dx}{dv/dx}\\).",
      formula: {
        label: "The chain rule",
        latex: "\\frac{dy}{dx} = \\frac{dy}{dt}\\cdot\\frac{dt}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\sqrt{\\sin 3x}\\).",
        steps: [
          "Outer layer, the square root: \\(\\dfrac{1}{2\\sqrt{\\sin 3x}}\\).",
          "Middle layer, the sine: \\(\\cos 3x\\).",
          "Inner layer, \\(3x\\): 3.",
          "Multiply the three factors.",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{3\\cos 3x}{2\\sqrt{\\sin 3x}}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\tan^2 x\\).",
        steps: ["\\(\\tan^2 x = (\\tan x)^2\\), so the derivative is \\(2\\tan x\\cdot\\sec^2 x\\)."],
        answer: "\\(2\\tan x\\sec^2 x\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}\\sin(\\tan x)\\).", answer: "\\(\\sec^2 x\\cos(\\tan x)\\)" },
        {
          prompt: "Differentiate \\((x^2 + 3)^4\\) with respect to \\(x^2 + 3\\).",
          answer: "\\(4(x^2 + 3)^3\\)",
        },
      ],
      pyqExampleId: "f2ecee66-30bd-436a-b8c5-da9b88039749",
      traps: [
        {
          title: "Stopping at the outer layer",
          body: "\\(\\dfrac{d}{dx}\\cos(x^3) = -3x^2\\sin(x^3)\\). Writing \\(-\\sin(x^3)\\) alone leaves out the inner factor and the mark for it.",
        },
        {
          title: "Reversing a standard derivative",
          body: "\\(\\tan x\\) has derivative \\(\\sec^2 x\\), but \\(\\sec^2 x\\) does not have derivative \\(\\tan x\\): its derivative is \\(2\\sec^2 x\\tan x\\). A true or false part tests exactly this reversal.",
        },
        {
          title: "With respect to x, or to the inside?",
          body: "'Differentiate \\(f(t)\\) with respect to t' wants \\(f'(t)\\) with no extra factor. Multiply by \\(\\dfrac{dt}{dx}\\) only when the question says with respect to x.",
        },
      ],
    },
  ],
};
