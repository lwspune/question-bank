import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_AD_MAXIMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima and Minima",
  title: "Maxima and Minima",
  oneLineDefinition:
    "A maximum or minimum value is the greatest or least value a function takes; the derivative finds the points where a local one can sit, and a test tells which kind it is.",
  whyItMatters:
    "6 questions, five of them one-mark parts. The minimum value of x² was asked in 2024 and again in 2026, of |x| in 2025, and of a fraction of two quadratics in 2026; the 2024 paper also asked for the name of a critical point in a blank. The one written answer, in 2023, finds the local maximum and minimum values of 3x⁴ + 4x³ − 12x² + 12.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmad-readoff",
      name: "Maximum and minimum values read from the form",
      intuition:
        "Some functions show their least value at a glance. A square or a modulus is never negative, so a function built on one has its least value where that part is zero, and it can grow without end.",
      definition:
        "- f has a **maximum value** in I if some c in I has \\(f(c) \\ge f(x)\\) for all x in I, and a **minimum value** if \\(f(c) \\le f(x)\\) for all x in I. The value is \\(f(c)\\); c is the point.\n" +
        "- \\(x^2 \\ge 0\\) and \\(|x| \\ge 0\\) for every real x, each equal to 0 only at \\(x = 0\\). So on R each has minimum value 0 at \\(x = 0\\) and no maximum value.\n" +
        "- In the same way \\((ax + b)^2 + k\\) has minimum value k, and \\(k - |x - a|\\) has maximum value k.\n" +
        "- \\(|x|\\) is not differentiable at 0, so the derivative tests cannot be used there; the minimum is read from the form.",
      formula: {
        label: "Least value of a square plus a constant",
        latex: "(ax + b)^2 + k \\ge k, \\text{ with equality at } x = -\\frac{b}{a}",
      },
      authoredExample: {
        prompt: "Find the maximum and minimum values, if any, of \\(f(x) = (3x + 2)^2 - 5\\), \\(x \\in \\mathbb{R}\\).",
        steps: [
          "\\((3x + 2)^2 \\ge 0\\) for every real x, so \\(f(x) \\ge -5\\).",
          "\\(f(x) = -5\\) when \\(3x + 2 = 0\\), that is \\(x = -\\dfrac{2}{3}\\).",
          "\\((3x + 2)^2\\) grows without end, so f has no maximum value.",
        ],
        answer: "Minimum value \\(-5\\) at \\(x = -\\dfrac{2}{3}\\); no maximum value",
      },
      selfCheckExample: {
        prompt: "Find the maximum value, if any, of \\(g(x) = 7 - |x + 1|\\), \\(x \\in \\mathbb{R}\\).",
        steps: ["\\(|x + 1| \\ge 0\\), so \\(g(x) \\le 7\\), with equality at \\(x = -1\\)."],
        answer: "Maximum value 7 at \\(x = -1\\); no minimum value",
      },
      practiceSet: [
        { prompt: "Write the minimum value of \\(f(x) = 4 + |x - 2|\\), \\(x \\in \\mathbb{R}\\).", answer: "4, at \\(x = 2\\)" },
        { prompt: "Does \\(f(x) = 5x + 1\\), \\(x \\in \\mathbb{R}\\), have a maximum or a minimum value?", answer: "Neither: it takes every real value" },
      ],
      pyqExampleId: "e6d7cbe1-2c55-4d59-ac21-1b1ac6c666a3",
      traps: [
        {
          title: "The point for the value",
          body: "For \\(x^2 + 9\\) the minimum value is 9 and the point of minimum is \\(x = 0\\). A blank asking for the value wants 9, not 0.",
        },
        {
          title: "Using f′(x) = 0 on a modulus",
          body: "\\(|x - 4|\\) has no derivative at \\(x = 4\\), which is exactly where its least value 0 sits. Read it from \\(|x - 4| \\ge 0\\) instead.",
        },
        {
          title: "Claiming a maximum that does not exist",
          body: "On all of R, \\(x^2\\) keeps growing, so it has no maximum value. Only on a closed interval such as \\([-3, 1]\\) does it get one (9, at \\(x = -3\\)).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmad-critical",
      name: "Critical points and the first derivative test",
      intuition:
        "At a hilltop or a valley bottom the graph is flat or has a corner. Those points are the only places a local maximum or minimum can be, so find them first, then watch how the sign of f′ changes as x passes through.",
      definition:
        "- **Critical point:** a point c in the domain of f at which either \\(f'(c) = 0\\) or f is not differentiable.\n" +
        "- If f has a local maximum or minimum at c (inside an open interval), then \\(f'(c) = 0\\) or f is not differentiable at c. The converse is false: \\(x^3\\) has \\(f'(0) = 0\\) but no maximum or minimum at 0.\n" +
        "- **First derivative test:** as x increases through c, f′ changing from positive to negative gives a local maximum; negative to positive gives a local minimum; no change of sign gives neither (a point of inflexion).",
      formula: {
        label: "Critical point",
        latex: "f'(c) = 0 \\quad \\text{or} \\quad f \\text{ not differentiable at } c",
      },
      authoredExample: {
        prompt: "Find the points of local maxima and local minima of \\(f(x) = x^3 - 3x^2\\) by the first derivative test.",
        steps: [
          "\\(f'(x) = 3x^2 - 6x = 3x(x - 2)\\), zero at \\(x = 0\\) and \\(x = 2\\).",
          "At \\(x = 0\\): \\(f'\\) goes from positive (left) to negative (right), so a local maximum, \\(f(0) = 0\\).",
          "At \\(x = 2\\): \\(f'\\) goes from negative to positive, so a local minimum, \\(f(2) = 8 - 12 = -4\\).",
        ],
        answer: "Local maximum at \\(x = 0\\) (value 0), local minimum at \\(x = 2\\) (value \\(-4\\))",
      },
      selfCheckExample: {
        prompt: "Find the critical point of \\(f(x) = |x - 3|\\) and say what kind of point it is.",
        steps: [
          "f is not differentiable at \\(x = 3\\), so \\(x = 3\\) is a critical point.",
          "f′ is \\(-1\\) to the left and \\(+1\\) to the right: a local minimum, value 0.",
        ],
        answer: "\\(x = 3\\), a point of local minimum",
      },
      practiceSet: [
        { prompt: "Find the critical points of \\(f(x) = 2x^3 + 3x^2 - 12x\\).", answer: "\\(f'(x) = 6(x + 2)(x - 1)\\): \\(x = -2\\) and \\(x = 1\\)" },
        { prompt: "Is \\(x = 0\\) a point of local maximum or local minimum of \\(f(x) = x^3\\)?", answer: "Neither: \\(f'(x) = 3x^2\\) does not change sign at 0, a point of inflexion" },
      ],
      pyqExampleId: "15905b94-e3e5-4070-aa53-ee5936d6ee67",
      traps: [
        {
          title: "Every critical point a maximum or minimum",
          body: "\\(f'(c) = 0\\) only makes c a candidate. For \\(x^3 + 1\\) at \\(x = 0\\) the slope is zero but the graph keeps rising: no maximum or minimum.",
        },
        {
          title: "Half the definition",
          body: "A critical point is where \\(f'(c) = 0\\) OR f is not differentiable. Leaving out the second part misses corners like \\(x = 0\\) for \\(|x|\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmad-second",
      name: "Second derivative test for local maximum and minimum values",
      intuition:
        "At a critical point the second derivative tells which way the curve bends. Bending down (f″ negative) means a hilltop; bending up (f″ positive) means a valley.",
      definition:
        "- Let f be twice differentiable at c with \\(f'(c) = 0\\).\n" +
        "- \\(f''(c) < 0\\): c is a point of **local maximum**, and \\(f(c)\\) is the local maximum value.\n" +
        "- \\(f''(c) > 0\\): c is a point of **local minimum**, and \\(f(c)\\) is the local minimum value.\n" +
        "- \\(f''(c) = 0\\): the test fails; go back to the first derivative test.\n" +
        "- **Board answer:** f′(x) factorised, the critical points, f″(x), the sign of f″ at each point, then each value \\(f(c)\\) worked out.",
      formula: {
        label: "Second derivative test",
        latex: "f'(c) = 0:\\quad f''(c) < 0 \\Rightarrow \\text{local maximum}, \\qquad f''(c) > 0 \\Rightarrow \\text{local minimum}",
      },
      authoredExample: {
        prompt: "Find the local maximum value of \\(f(x) = \\sin x + \\cos x\\), \\(0 < x < \\dfrac{\\pi}{2}\\).",
        steps: [
          "\\(f'(x) = \\cos x - \\sin x = 0\\) gives \\(\\tan x = 1\\), so \\(x = \\dfrac{\\pi}{4}\\).",
          "\\(f''(x) = -\\sin x - \\cos x\\), and \\(f''\\left(\\dfrac{\\pi}{4}\\right) = -\\sqrt{2} < 0\\): a local maximum.",
          "\\(f\\left(\\dfrac{\\pi}{4}\\right) = \\dfrac{1}{\\sqrt{2}} + \\dfrac{1}{\\sqrt{2}} = \\sqrt{2}\\).",
        ],
        answer: "Local maximum value \\(\\sqrt{2}\\) at \\(x = \\dfrac{\\pi}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find the local minimum value of \\(f(x) = xe^x\\).",
        steps: [
          "\\(f'(x) = e^x(x + 1) = 0\\) at \\(x = -1\\).",
          "\\(f''(x) = e^x(x + 2)\\), so \\(f''(-1) = e^{-1} > 0\\): a local minimum.",
        ],
        answer: "\\(-\\dfrac{1}{e}\\), at \\(x = -1\\)",
      },
      practiceSet: [
        { prompt: "Find the local maximum value of \\(f(x) = 5 + 4x - x^2\\).", answer: "9, at \\(x = 2\\) (\\(f''(x) = -2 < 0\\))" },
        { prompt: "For \\(f(x) = x^4\\), what does the second derivative test say at \\(x = 0\\)?", answer: "It fails, since \\(f''(0) = 0\\); the first derivative test gives a local minimum" },
      ],
      pyqExampleId: "03db5dca-3be7-4de4-9547-73a96eec021c",
      traps: [
        {
          title: "Giving the point, not the value",
          body: "\"Local maximum at \\(x = 2\\)\" is half an answer when the question asks for VALUES. Work out \\(f(2)\\) and write it.",
        },
        {
          title: "Reading the sign of f″ the wrong way",
          body: "Negative \\(f''(c)\\) is a maximum and positive is a minimum. For \\(5 + 4x - x^2\\), \\(f'' = -2\\), so \\(x = 2\\) is a maximum.",
        },
        {
          title: "Missing a root of f′(x)",
          body: "If \\(f'(x) = 4x^3 - 4x = 4x(x - 1)(x + 1)\\), there are three critical points. Take out the common factor x first, or \\(x = 0\\) is lost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmad-rational",
      name: "Least value of a fraction of two expressions",
      intuition:
        "For a fraction like a quadratic over a quadratic, the quotient rule gives f′(x), and its zeros are the only candidates. Compare the values there with what the fraction tends to as x grows large, and the least of them is the answer.",
      definition:
        "- **Quotient rule:** \\(\\dfrac{d}{dx}\\left(\\dfrac{u}{v}\\right) = \\dfrac{vu' - uv'}{v^2}\\). The denominator \\(v^2\\) is positive, so the sign of f′ is the sign of \\(vu' - uv'\\).\n" +
        "- Solve \\(vu' - uv' = 0\\), find f at each root, and find the value f tends to as \\(x \\to \\pm\\infty\\) (the ratio of the \\(x^2\\) coefficients).\n" +
        "- **Without calculus:** put \\(y = f(x)\\), clear the fraction to get a quadratic in x, and use that x is real: discriminant \\(\\ge 0\\). This gives the range of y at once.\n" +
        "- The NCERT book has no question of this form; the 2026 paper asked it as a one-mark part, so write the value and keep the working short.",
      formula: {
        label: "Quotient rule",
        latex: "\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v\\,u' - u\\,v'}{v^2}",
      },
      authoredExample: {
        prompt: "Find the maximum and minimum values of \\(f(x) = \\dfrac{2x}{1 + x^2}\\), \\(x \\in \\mathbb{R}\\).",
        steps: [
          "\\(f'(x) = \\dfrac{(1 + x^2)(2) - 2x(2x)}{(1 + x^2)^2} = \\dfrac{2(1 - x^2)}{(1 + x^2)^2}\\), zero at \\(x = \\pm 1\\).",
          "\\(f(1) = 1\\) and \\(f(-1) = -1\\).",
          "As \\(x \\to \\pm\\infty\\), \\(f(x) \\to 0\\), which lies between them.",
        ],
        answer: "Maximum value 1 at \\(x = 1\\), minimum value \\(-1\\) at \\(x = -1\\)",
      },
      selfCheckExample: {
        prompt: "Find the least value of \\(f(x) = x + \\dfrac{9}{x}\\) for \\(x > 0\\).",
        steps: [
          "\\(f'(x) = 1 - \\dfrac{9}{x^2} = 0\\) at \\(x = 3\\) (x is positive).",
          "\\(f''(x) = \\dfrac{18}{x^3} > 0\\), so a minimum: \\(f(3) = 3 + 3 = 6\\).",
        ],
        answer: "6, at \\(x = 3\\)",
      },
      practiceSet: [
        { prompt: "Find the greatest value of \\(\\dfrac{1}{x^2 + 4}\\), \\(x \\in \\mathbb{R}\\).", answer: "\\(\\dfrac{1}{4}\\), at \\(x = 0\\), where the denominator is least" },
        { prompt: "Find the least value of \\(x^2 + 2x + 5\\), \\(x \\in \\mathbb{R}\\).", answer: "4, at \\(x = -1\\)" },
      ],
      pyqExampleId: "bc54dbe2-9e3e-40f9-8800-d486c919975a",
      traps: [
        {
          title: "Subtracting the quotient rule the wrong way",
          body: "It is \\(vu' - uv'\\), denominator's copy first. Swapping the two terms flips the sign of f′ and turns every maximum into a minimum.",
        },
        {
          title: "Forgetting the value at the far ends",
          body: "For \\(\\dfrac{2x}{1 + x^2}\\) compare \\(f(\\pm 1)\\) with the limit 0 as x grows large. A fraction can approach a value it never reaches, so check that the least value is actually taken at some x.",
        },
      ],
    },
  ],
};
