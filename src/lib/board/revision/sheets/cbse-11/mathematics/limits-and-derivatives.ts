import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 12 Limits and Derivatives. Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Limits and Derivatives",
  chapterSlug: "limits-and-derivatives",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 12",
  keyPoints: [
    {
      term: "Intuitive derivative",
      text: "Velocity is the rate of change of displacement. Average velocities over shorter and shorter intervals approach the instantaneous velocity, which equals the **slope of the tangent** to the distance-time curve.",
    },
    {
      term: "Left and right hand limits",
      text: "\\(\\lim_{x \\to a^-} f(x)\\) is the expected value of f at a given the values of f near a on the left; \\(\\lim_{x \\to a^+} f(x)\\) uses values on the right.",
    },
    {
      term: "Limit",
      text: "If the left and right hand limits coincide, the common value is \\(\\lim_{x \\to a} f(x)\\). The limit and \\(f(a)\\) may not be the same; one may even be defined and not the other.",
    },
    {
      term: "Algebra of limits",
      text: "If both limits exist, the limit of a sum, difference, product or quotient is the sum, difference, product or quotient of the limits (the quotient needs the denominator's limit to be non-zero).",
    },
    {
      term: "Polynomials and rational functions",
      text: "For a polynomial, \\(\\lim_{x \\to a} f(x) = f(a)\\). For a rational function \\(\\frac{g(x)}{h(x)}\\) with \\(h(a) \\neq 0\\), substitute. If both are 0 at a, factor out \\((x - a)\\) and cancel first.",
    },
    {
      term: "Comparison and sandwich",
      text: "If \\(f(x) \\le g(x)\\) and both limits exist, \\(\\lim f \\le \\lim g\\). **Sandwich theorem**: if \\(f(x) \\le g(x) \\le h(x)\\) and \\(\\lim f = l = \\lim h\\) at a, then \\(\\lim g = l\\).",
    },
    {
      term: "Trigonometric limits",
      text: "From \\(\\sin x < x < \\tan x\\) for small positive x, the sandwich theorem gives \\(\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1\\) and \\(\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0\\). Also \\(\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1\\).",
    },
    {
      term: "Derivative at a point",
      text: "\\(f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}\\), if the limit exists. Geometrically it is the **slope of the tangent** to y = f(x) at (a, f(a)).",
    },
    {
      term: "Derivative function",
      text: "\\(f'(x) = \\frac{d}{dx}f(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}\\). Finding it from this definition is differentiating from **first principle**.",
    },
    {
      term: "Algebra of derivatives",
      text: "\\((u \\pm v)' = u' \\pm v'\\); product rule \\((uv)' = u'v + uv'\\); quotient rule \\(\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}\\), \\(v \\neq 0\\). The derivative of a constant is zero.",
    },
    {
      term: "Standard derivatives",
      text: "\\(\\frac{d}{dx}x^n = nx^{n-1}\\); a polynomial \\(a_nx^n + \\ldots + a_0\\) has derivative \\(na_nx^{n-1} + \\ldots + a_1\\). \\(\\frac{d}{dx}\\sin x = \\cos x\\), \\(\\frac{d}{dx}\\cos x = -\\sin x\\), \\(\\frac{d}{dx}\\tan x = \\sec^2 x\\).",
    },
  ],
  formulas: [
    { label: "Limit exists", latex: "\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = \\lim_{x \\to a} f(x)" },
    { label: "Standard algebraic limit", latex: "\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = na^{n-1}" },
    { label: "sin x over x", latex: "\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1" },
    { label: "One minus cos x over x", latex: "\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0" },
    { label: "tan x over x", latex: "\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1" },
    { label: "Derivative from first principle", latex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}" },
    { label: "Sum and difference rule", latex: "\\frac{d}{dx}(u \\pm v) = \\frac{du}{dx} \\pm \\frac{dv}{dx}" },
    { label: "Product rule", latex: "\\frac{d}{dx}(uv) = \\frac{du}{dx}v + u\\frac{dv}{dx}" },
    { label: "Quotient rule", latex: "\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{\\frac{du}{dx}v - u\\frac{dv}{dx}}{v^2}" },
    { label: "Power rule", latex: "\\frac{d}{dx}x^n = nx^{n-1}" },
    {
      label: "Trigonometric derivatives",
      latex: "\\frac{d}{dx}\\sin x = \\cos x, \\quad \\frac{d}{dx}\\cos x = -\\sin x, \\quad \\frac{d}{dx}\\tan x = \\sec^2 x",
    },
    { label: "cot x", latex: "\\frac{d}{dx}\\cot x = -\\csc^2 x" },
  ],
  derivations: [
    {
      title: "lim (sin x)/x = 1",
      steps: [
        "In a unit circle, compare the areas of triangle OAC, sector OAC and triangle OAB for 0 < x < π/2.",
        "This gives sin x < x < tan x.",
        "Divide by sin x and invert: cos x < (sin x)/x < 1.",
        "As x → 0, cos x → 1, so by the sandwich theorem (sin x)/x → 1.",
      ],
    },
    {
      title: "Derivative of sin x from first principle",
      steps: [
        "f'(x) = lim (sin(x + h) − sin x)/h as h → 0.",
        "sin(x + h) − sin x = 2 cos(x + h/2) sin(h/2).",
        "So f'(x) = lim cos(x + h/2) · [sin(h/2)/(h/2)].",
        "= cos x · 1 = cos x.",
      ],
    },
    {
      title: "Derivative of tan x by the quotient rule",
      steps: [
        "tan x = sin x / cos x.",
        "d/dx tan x = (cos x · cos x − sin x · (−sin x))/cos² x.",
        "= (cos² x + sin² x)/cos² x = 1/cos² x = sec² x.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Derivative as the slope of the tangent",
      labels: [
        "Curve y = f(x) with points P(a, f(a)) and Q(a + h, f(a + h))",
        "Chord PQ has slope (f(a + h) − f(a))/h",
        "As h → 0, Q moves to P and PQ becomes the tangent",
      ],
    },
    {
      title: "Proof of sin x < x < tan x",
      labels: [
        "Unit circle, centre O, angle x at O",
        "Triangle OAC inside sector OAC inside triangle OAB",
        "AB = tan x along the tangent at A",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Limit means the value",
      body: "\\(\\lim_{x \\to a} f(x)\\) need not equal \\(f(a)\\). Check both one-sided limits, especially for piecewise functions.",
    },
    {
      title: "Stopping at 0/0",
      body: "0/0 is not an answer: factor and cancel \\((x - a)\\), or rewrite to use \\(\\frac{\\sin x}{x}\\).",
    },
    {
      title: "Degrees in trig limits",
      body: "\\(\\lim_{x \\to 0}\\frac{\\sin x}{x} = 1\\) holds with x in **radians**.",
    },
    {
      title: "Product rule as a product",
      body: "\\((uv)' \\neq u'v'\\). Use \\(u'v + uv'\\).",
    },
    {
      title: "Order in the quotient rule",
      body: "The numerator is \\(u'v - uv'\\), numerator's derivative first. Swapping gives the wrong sign.",
    },
    {
      title: "Scaling inside sin",
      body: "For \\(\\lim_{x \\to 0}\\frac{\\sin 4x}{\\sin 2x}\\), write \\(\\frac{\\sin 4x}{4x} \\cdot \\frac{2x}{\\sin 2x} \\cdot 2 = 2\\); do not cancel the sin.",
    },
  ],
};

export default sheet;
