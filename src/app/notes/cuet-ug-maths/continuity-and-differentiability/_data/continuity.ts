import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_CD_CONTINUITY_NOTE: SubtopicNote = {
  subtopicName: "Continuity and Differentiability at a Point",
  title: "Continuity and Differentiability at a Point",
  oneLineDefinition:
    "When a function is continuous at a point, where an absolute value or a step makes it fail to be differentiable, and how to find the constant that makes a piecewise function behave.",
  whyItMatters:
    "This page has 7 questions, at least one every year. Three ask for the constant that makes a piecewise function continuous, one the constant that makes it differentiable, and three ask which functions are continuous or differentiable, two of them as a match of four functions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmcd-continuity",
      name: "Continuity at a point",
      intuition:
        "A function is continuous at a point when you can draw its graph through that point without lifting the pen. In symbols: the value the function approaches from the left, the value it approaches from the right, and the value it actually takes there must all be the same number. For a piecewise function this turns into one equation, the two pieces must meet, and that equation fixes the unknown constant.",
      definition:
        "- f is **continuous at c** when the left-hand limit, the right-hand limit and f(c) are all equal.\n" +
        "- For a function given by one formula on each side of c: put x = c into both formulas and set them equal (use the piece that holds at c for f(c)).\n" +
        "- For a function given as a fraction away from c and a number at c: find the limit of the fraction at c and set it equal to that number. Standard limits: \\(\\lim_{x \\to 0} \\dfrac{\\sin x}{x} = 1\\), and a cosine near \\(\\tfrac{\\pi}{2}\\) becomes a sine near 0 when you put \\(x = \\tfrac{\\pi}{2} - h\\).\n" +
        "- Polynomials, sin x, cos x, eˣ and |x| are continuous everywhere. Sums, differences, products and compositions of continuous functions are continuous, and so is a quotient wherever the bottom is not 0.\n" +
        "- **Continuous everywhere** means at every point of the function's domain. So tan x and 1/x are continuous functions, even though they are not defined at some points.",
      formula: {
        label: "Continuity at c",
        latex: "\\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = f(c)",
        symbols: [
          { symbol: "\\(x \\to c^-\\)", meaning: "x approaching c from the left" },
          { symbol: "\\(x \\to c^+\\)", meaning: "x approaching c from the right" },
        ],
      },
      authoredExample: {
        prompt:
          "Find k so that \\(f(x) = \\begin{cases} kx + 1, & x \\le 2 \\\\ 3x - 1, & x > 2 \\end{cases}\\) is continuous at x = 2.",
        steps: [
          "Left piece at 2: \\(2k + 1\\). This is also f(2).",
          "Right piece at 2: \\(3(2) - 1 = 5\\).",
          "Set them equal: \\(2k + 1 = 5\\).",
        ],
        answer: "\\(k = 2\\)",
      },
      selfCheckExample: {
        prompt:
          "Find k so that \\(f(x) = \\dfrac{\\sin 5x}{3x}\\) for \\(x \\ne 0\\) and f(0) = k is continuous at 0.",
        steps: [
          "Write \\(\\dfrac{\\sin 5x}{3x} = \\dfrac{5}{3} \\cdot \\dfrac{\\sin 5x}{5x}\\), and the second factor tends to 1.",
          "Continuity needs k to equal the limit.",
        ],
        answer: "\\(k = \\dfrac{5}{3}\\)",
      },
      practiceSet: [
        {
          prompt: "Find a so that f(x) = ax² for x ≤ 1 and f(x) = 4x − 1 for x > 1 is continuous at 1.",
          answer: "a = 3",
        },
        {
          prompt: "Is f(x) = (x² − 1)/(x − 1) for x ≠ 1, f(1) = 3, continuous at 1?",
          answer: "No: the limit is 2, but f(1) = 3",
        },
        {
          prompt: "At which points is f(x) = 1/(x − 4) not continuous?",
          answer: "None: x = 4 is not in its domain, and it is continuous everywhere else",
        },
      ],
      pyqExampleId: "5b209721-ad6d-4fd6-b5cd-b91ec6b32c9b",
      traps: [
        {
          title: "Not defined is not discontinuous",
          body: "A point outside the domain is not a point of discontinuity. 1/x is a continuous function, because it is continuous at every point where it is defined. A statement that tan x or cot x is continuous at every real number is false, though, because those numbers include points outside the domain.",
        },
        {
          title: "Check which piece owns the point",
          body: "With x ≤ c on one side and x > c on the other, f(c) comes from the first piece. Both pieces must still give the same value at c, so the equation is the same, but a question asking for f(c) itself needs the right piece.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmcd-corners",
      name: "Corners and jumps: where differentiability fails",
      intuition:
        "A function can be continuous at a point and still have no derivative there. The graph of an absolute value turns sharply where its inside changes sign: the slope is one number on the left and another on the right, so there is no single tangent. A step function like the greatest integer function is worse: it jumps, so it is not even continuous there.",
      definition:
        "- |g(x)| is continuous wherever g is. It has a **corner** where g(x) = 0 and g changes sign, and is differentiable at every other point where g is.\n" +
        "- A sum of absolute values has a corner at each of their points, one point for each term whose inside changes sign there.\n" +
        "- \\(x|x|\\) has no corner at 0: it equals \\(x^2\\) on the right and \\(-x^2\\) on the left, and both slopes are 0 there.\n" +
        "- x − |x| is 0 for x ≥ 0 and 2x for x < 0: a corner at 0 only.\n" +
        "- [x], the greatest integer function, jumps at every integer, so [x] and x − [x] are neither continuous nor differentiable at an integer.\n" +
        "- Differentiable at a point means continuous there. The reverse is false: continuous does not mean differentiable.",
      formula: {
        label: "Slope of an absolute value away from its zero",
        latex: "\\frac{d}{dx}|x| = \\frac{x}{|x|} \\quad (x \\ne 0)",
      },
      authoredExample: {
        prompt: "Where is \\(f(x) = |x^2 - 9|\\) not differentiable?",
        steps: [
          "The inside \\(x^2 - 9\\) is 0 at x = 3 and x = −3, and changes sign at both.",
          "Everywhere else f is a polynomial on each side, so it is differentiable.",
        ],
        answer: "At x = 3 and x = −3 only",
      },
      selfCheckExample: {
        prompt: "Where is \\(f(x) = |x + 1| + |x - 3|\\) not differentiable?",
        steps: [
          "Each term has a corner where its inside is 0.",
        ],
        answer: "At x = −1 and x = 3",
      },
      practiceSet: [
        { prompt: "Is \\(f(x) = |x^2|\\) differentiable at 0?", answer: "Yes: it is x², and x² never changes sign" },
        { prompt: "Where is \\(f(x) = |\\sin x|\\) not differentiable?", answer: "At every multiple of π" },
        { prompt: "Is x − [x] continuous at x = 2.5?", answer: "Yes: [x] is constant near 2.5" },
      ],
      pyqExampleId: "dce0f4c8-c881-4c3e-bff5-7beff32f561d",
      traps: [
        {
          title: "A zero without a sign change is smooth",
          body: "|g(x)| has a corner only where g changes sign. |x²| and |x⁴| stay smooth at 0, because an even power never changes sign.",
        },
        {
          title: "x|x| is not |x|",
          body: "Multiplying by x straightens the corner: x|x| has slope 0 from both sides at 0, so it is differentiable everywhere.",
        },
        {
          title: "The step is a jump, not a corner",
          body: "x − [x] is continuous between integers and jumps at each one. It fails to be differentiable at an integer because it fails to be continuous there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmcd-differentiable",
      name: "Finding the constant that makes a function differentiable",
      intuition:
        "A piecewise function is differentiable where the pieces join only if two things happen together: the pieces meet, and they meet at the same slope. The first condition is continuity, and it is usually enough on its own to fix one unknown constant. The second condition checks it, or fixes a second constant.",
      definition:
        "- Write Lf′(c) for the slope from the left and Rf′(c) for the slope from the right.\n" +
        "- f is **differentiable at c** when f is continuous at c and Lf′(c) = Rf′(c).\n" +
        "- For pieces given by formulas: set the two formulas equal at c, then set their derivatives equal at c.\n" +
        "- An absolute value piece is replaced by the matching plain expression on that side of c before you differentiate. For example, near a point where x − 5 is negative, |x − 5| is 5 − x.\n" +
        "- One unknown: continuity fixes it, and the slope condition must then hold, or no value works. Two unknowns: use both conditions.",
      formula: {
        label: "Left and right derivatives",
        latex:
          "Lf'(c) = \\lim_{h \\to 0^-} \\frac{f(c + h) - f(c)}{h}, \\qquad Rf'(c) = \\lim_{h \\to 0^+} \\frac{f(c + h) - f(c)}{h}",
      },
      authoredExample: {
        prompt:
          "Find a and b so that \\(f(x) = \\begin{cases} ax^2 + b, & x < 2 \\\\ 4x - 1, & x \\ge 2 \\end{cases}\\) is differentiable at 2.",
        steps: [
          "Slopes: left \\(2ax\\) gives 4a at 2, right gives 4. So \\(4a = 4\\) and a = 1.",
          "Values meet: \\(4a + b = 7\\), so \\(b = 3\\).",
        ],
        answer: "a = 1, b = 3",
      },
      selfCheckExample: {
        prompt:
          "Is \\(f(x) = \\begin{cases} x^2, & x < 3 \\\\ 6x - 9, & x \\ge 3 \\end{cases}\\) differentiable at 3?",
        steps: [
          "Values: 9 and 9, so f is continuous at 3.",
          "Slopes: 2x gives 6, and the right piece has slope 6.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is f(x) = |x − 5| differentiable at 5?", answer: "No: the slopes are −1 and 1" },
        {
          prompt: "Find k so that f(x) = kx² for x < 2 and f(x) = 4x − 4 for x ≥ 2 is continuous at 2. Is it then differentiable there?",
          answer: "k = 1, and yes: both slopes are 4",
        },
        { prompt: "Near x = 4, write |x − 6| without the bars.", answer: "6 − x" },
      ],
      pyqExampleId: "05417cc9-0919-467c-aa23-51d60187ff2e",
      traps: [
        {
          title: "Continuity first",
          body: "Equal slopes alone do not make a function differentiable. Two lines with the same slope that do not meet form a jump, and a jump has no derivative.",
        },
        {
          title: "Open the bars on the right side",
          body: "Before differentiating |x − a| near a point, decide its sign there. Treating it as x − a when x − a is negative flips the sign of the slope.",
        },
      ],
    },
  ],
};
