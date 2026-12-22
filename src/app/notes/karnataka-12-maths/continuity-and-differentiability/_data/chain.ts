import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_CD_CHAIN_NOTE: SubtopicNote = {
  subtopicName: "Differentiability and the Chain Rule",
  title: "Differentiability and the Chain Rule",
  oneLineDefinition:
    "A function has a derivative at a point only when its slope from the left and its slope from the right are the same finite number; a function inside a function is differentiated one layer at a time.",
  whyItMatters:
    "6 questions, all one-mark parts of Part A. Four are about slopes at a corner or a jump: where [x] is not differentiable between 2 and 5 (2024), two statements about the corner of y = |x − 1| read from a graph (2025), and the left hand derivative of |x − 2| at 2 (2026 Exam 2, an MCQ) and of |x| at 0 (2026 Exam 1, a blank). Two are chain rule MCQs: sin(x² + 5) (2024) and f′(π/4) for cos 2x (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamcd-corner",
      name: "Left and right hand derivatives at a corner or a jump",
      intuition:
        "Slide a ruler along a graph so it just touches the curve. At a smooth point the ruler has one tilt. At a sharp corner it can rock between two tilts, one from each side, so there is no single slope. At a jump the graph is broken and no slope exists at all.",
      definition:
        "- The left hand derivative at c is \\(\\lim_{h \\to 0^-}\\dfrac{f(c + h) - f(c)}{h}\\); the right hand derivative uses \\(h \\to 0^+\\).\n" +
        "- f is differentiable at c when both exist and are equal; their common value is \\(f'(c)\\).\n" +
        "- **Every differentiable function is continuous, but the converse is not true.** A corner such as \\(|x|\\) at 0 is continuous with left hand derivative \\(-1\\) and right hand derivative \\(1\\).\n" +
        "- For \\(|x - c|\\): on the left of c it equals \\(c - x\\) (slope \\(-1\\)), on the right it equals \\(x - c\\) (slope 1).\n" +
        "- The greatest integer function \\([x]\\) jumps at every integer, so it is not continuous there, and therefore not differentiable there.",
      formula: {
        label: "Left hand derivative at c",
        latex: "Lf'(c) = \\lim_{h \\to 0^-}\\frac{f(c + h) - f(c)}{h}",
      },
      authoredExample: {
        prompt:
          "Is \\(f(x) = \\begin{cases} 3 - x, & x < 2 \\\\ x - 1, & x \\ge 2 \\end{cases}\\) differentiable at \\(x = 2\\)?",
        steps: [
          "\\(f(2) = 2 - 1 = 1\\), from the second piece.",
          "Left hand derivative: \\(\\lim_{h \\to 0^-}\\dfrac{[3 - (2 + h)] - 1}{h} = \\lim_{h \\to 0^-}\\dfrac{-h}{h} = -1\\).",
          "Right hand derivative: \\(\\lim_{h \\to 0^+}\\dfrac{[(2 + h) - 1] - 1}{h} = \\lim_{h \\to 0^+}\\dfrac{h}{h} = 1\\).",
          "The two one-sided derivatives are different.",
        ],
        answer: "Not differentiable at \\(x = 2\\) (a corner), although f is continuous there.",
      },
      selfCheckExample: {
        prompt: "Find both one-sided derivatives of \\(f(x) = |x| + x\\) at \\(x = 0\\). Is f differentiable there?",
        steps: [
          "For \\(h < 0\\): \\(\\dfrac{|h| + h}{h} = \\dfrac{-h + h}{h} = 0\\). For \\(h > 0\\): \\(\\dfrac{2h}{h} = 2\\).",
        ],
        answer: "Left 0, right 2, so f is not differentiable at 0.",
      },
      practiceSet: [
        {
          prompt: "At which points of \\(-1 < x < 2\\) is \\(f(x) = [x]\\) not differentiable?",
          answer: "At \\(x = 0\\) and \\(x = 1\\), the integers inside the interval",
        },
        {
          prompt: "Find the left and right hand derivatives of \\(f(x) = |\\sin x|\\) at \\(x = 0\\).",
          answer: "Left: \\(\\dfrac{-\\sin h}{h} \\to -1\\). Right: \\(\\dfrac{\\sin h}{h} \\to 1\\). Not differentiable at 0",
        },
      ],
      pyqExampleId: "c2df0aa8-6b74-4f6d-915c-ea22373df7e8",
      traps: [
        {
          title: "'Does not exist' is not the one-sided answer",
          body: "At a corner the derivative does not exist, but each one-sided derivative does. When the question asks only for the left hand derivative, give its number, not 'does not exist'.",
        },
        {
          title: "End points of an open interval",
          body: "In \\(a < x < b\\) the end points a and b are not part of the interval. Count only the integers strictly between them when you list where \\([x]\\) fails.",
        },
        {
          title: "A corner is still joined up",
          body: "A graph with a sharp turn is continuous at the turn. The statement that fails there is differentiability, not continuity, so read each statement of a two-statement MCQ against the right property.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamcd-chain",
      name: "The chain rule, one layer at a time",
      intuition:
        "Peel the function like an onion. Differentiate the outside layer and leave what is inside untouched, then multiply by the derivative of the next layer in, and keep going until you reach plain x.",
      definition:
        "- If \\(y = f(t)\\) and \\(t = u(x)\\), then \\(\\dfrac{dy}{dx} = \\dfrac{dy}{dt}\\cdot\\dfrac{dt}{dx}\\).\n" +
        "- Each layer gives one factor: \\(\\dfrac{d}{dx}f(g(h(x))) = f'(g(h(x)))\\cdot g'(h(x))\\cdot h'(x)\\).\n" +
        "- A power of a trigonometric function is a layer too: \\(\\cos^2 u = (\\cos u)^2\\).\n" +
        "- To find \\(f'(a)\\), differentiate first, simplify, then put \\(x = a\\).",
      formula: {
        label: "The chain rule",
        latex: "\\frac{dy}{dx} = \\frac{dy}{dt}\\cdot\\frac{dt}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\cos^2(4x + 1)\\).",
        steps: [
          "Outer layer, the square: \\(2\\cos(4x + 1)\\).",
          "Middle layer, the cosine: \\(-\\sin(4x + 1)\\).",
          "Inner layer, \\(4x + 1\\): 4.",
          "Multiply: \\(-8\\sin(4x + 1)\\cos(4x + 1)\\), and \\(2\\sin\\theta\\cos\\theta = \\sin 2\\theta\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = -4\\sin(8x + 2)\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}(x^3 + 1)^5\\).",
        steps: ["Outer: \\(5(x^3 + 1)^4\\). Inner: \\(3x^2\\)."],
        answer: "\\(15x^2(x^3 + 1)^4\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}\\sin\\sqrt{x}\\).", answer: "\\(\\dfrac{\\cos\\sqrt{x}}{2\\sqrt{x}}\\)" },
        {
          prompt: "Find \\(\\dfrac{d}{dx}\\sec(2x + 7)\\).",
          answer: "\\(2\\sec(2x + 7)\\tan(2x + 7)\\)",
        },
      ],
      pyqExampleId: "dcb5fb2a-bd64-426a-87a6-b5d76e3c35ad",
      traps: [
        {
          title: "Forgetting the inner factor",
          body: "\\(\\dfrac{d}{dx}\\sin(4x - 3) = 4\\cos(4x - 3)\\). The option without the 4 is always there for the student who stops after the outer layer.",
        },
        {
          title: "The minus sign of the cosine",
          body: "\\(\\dfrac{d}{dx}\\cos u = -\\sin u\\cdot\\dfrac{du}{dx}\\). Drop the minus sign and you land on the positive twin of the right answer, which the paper also prints.",
        },
        {
          title: "A minus sign that is not there",
          body: "The derivative of sine is plus cosine. An option with a minus sign in front of the cosine is the cosine rule applied to the wrong function.",
        },
      ],
    },
  ],
};
