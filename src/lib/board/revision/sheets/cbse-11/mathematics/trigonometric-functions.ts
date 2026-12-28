import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 3 Trigonometric Functions. Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Trigonometric Functions",
  chapterSlug: "trigonometric-functions",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 3",
  keyPoints: [
    {
      term: "Angle",
      text: "Angle is a measure of rotation of a given ray about its initial point. Anticlockwise rotation gives a **positive** angle, clockwise a **negative** one.",
    },
    {
      term: "Degree measure",
      text: "One degree is \\(\\frac{1}{360}\\) of a full revolution. \\(1^\\circ = 60'\\) (minutes) and \\(1' = 60''\\) (seconds).",
    },
    {
      term: "Radian measure",
      text: "The angle subtended at the centre of a unit circle by an arc of length 1 unit is **1 radian**. In a circle of radius r, an arc of length l subtends \\(\\theta = \\frac{l}{r}\\) radians.",
    },
    {
      term: "Degree and radian",
      text: "\\(\\pi\\) radian = 180°. So 1 radian ≈ 57° 16′ and 1° ≈ 0.01746 radian. 30°, 45°, 60°, 90° are \\(\\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}\\).",
    },
    {
      term: "Definition on the unit circle",
      text: "If P(a, b) on the unit circle makes angle x with the positive x-axis, \\(\\cos x = a\\) and \\(\\sin x = b\\). So \\(\\cos^2 x + \\sin^2 x = 1\\). Angles that are integral multiples of \\(\\frac{\\pi}{2}\\) are **quadrantal** angles.",
    },
    {
      term: "Zeros",
      text: "\\(\\sin x = 0\\) implies \\(x = n\\pi\\); \\(\\cos x = 0\\) implies \\(x = (2n + 1)\\frac{\\pi}{2}\\), where n is any integer.",
    },
    {
      term: "Signs in quadrants",
      text: "sin x is positive in quadrants I and II, negative in III and IV. cos x is positive in I and IV, negative in II and III. tan x follows from sin/cos: positive in I and III.",
    },
    {
      term: "Domain and range",
      text: "sin and cos: domain R, range [−1, 1]. tan: x ≠ \\((2n + 1)\\frac{\\pi}{2}\\), range R. cot: x ≠ nπ, range R. sec: x ≠ \\((2n + 1)\\frac{\\pi}{2}\\), cosec: x ≠ nπ; both have range y ≤ −1 or y ≥ 1.",
    },
    {
      term: "Periodicity",
      text: "sin and cos repeat after \\(2\\pi\\): \\(\\sin(2n\\pi + x) = \\sin x\\), \\(\\cos(2n\\pi + x) = \\cos x\\). Also \\(\\sin(-x) = -\\sin x\\) and \\(\\cos(-x) = \\cos x\\).",
    },
    {
      term: "Increase and decrease of sin x",
      text: "sin x increases from 0 to 1 in quadrant I, decreases from 1 to 0 in II, decreases from 0 to −1 in III and increases from −1 to 0 in IV.",
    },
    {
      term: "Allied angles",
      text: "\\(\\cos(\\frac{\\pi}{2} - x) = \\sin x\\), \\(\\sin(\\frac{\\pi}{2} - x) = \\cos x\\); \\(\\cos(\\frac{\\pi}{2} + x) = -\\sin x\\), \\(\\sin(\\frac{\\pi}{2} + x) = \\cos x\\); \\(\\cos(\\pi \\pm x) = -\\cos x\\); \\(\\sin(\\pi - x) = \\sin x\\), \\(\\sin(\\pi + x) = -\\sin x\\).",
    },
  ],
  formulas: [
    { label: "Arc length", latex: "l = r\\theta" },
    {
      label: "Degree and radian",
      latex: "\\text{Radian measure} = \\frac{\\pi}{180} \\times \\text{Degree measure}",
    },
    {
      label: "Pythagorean identities",
      latex: "\\cos^2 x + \\sin^2 x = 1, \\quad 1 + \\tan^2 x = \\sec^2 x, \\quad 1 + \\cot^2 x = \\csc^2 x",
    },
    { label: "cos of a sum or difference", latex: "\\cos(x \\pm y) = \\cos x\\cos y \\mp \\sin x\\sin y" },
    { label: "sin of a sum or difference", latex: "\\sin(x \\pm y) = \\sin x\\cos y \\pm \\cos x\\sin y" },
    { label: "tan of a sum or difference", latex: "\\tan(x \\pm y) = \\frac{\\tan x \\pm \\tan y}{1 \\mp \\tan x\\tan y}" },
    { label: "cot of a sum", latex: "\\cot(x + y) = \\frac{\\cot x\\cot y - 1}{\\cot y + \\cot x}" },
    { label: "cot of a difference", latex: "\\cot(x - y) = \\frac{\\cot x\\cot y + 1}{\\cot y - \\cot x}" },
    {
      label: "cos 2x",
      latex: "\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x = \\frac{1 - \\tan^2 x}{1 + \\tan^2 x}",
    },
    { label: "sin 2x", latex: "\\sin 2x = 2\\sin x\\cos x = \\frac{2\\tan x}{1 + \\tan^2 x}" },
    { label: "tan 2x", latex: "\\tan 2x = \\frac{2\\tan x}{1 - \\tan^2 x}" },
    { label: "Triple angles of sin and cos", latex: "\\sin 3x = 3\\sin x - 4\\sin^3 x, \\quad \\cos 3x = 4\\cos^3 x - 3\\cos x" },
    { label: "tan 3x", latex: "\\tan 3x = \\frac{3\\tan x - \\tan^3 x}{1 - 3\\tan^2 x}" },
    {
      label: "Sum to product, cosines",
      latex: "\\cos x + \\cos y = 2\\cos\\tfrac{x+y}{2}\\cos\\tfrac{x-y}{2}, \\quad \\cos x - \\cos y = -2\\sin\\tfrac{x+y}{2}\\sin\\tfrac{x-y}{2}",
    },
    {
      label: "Sum to product, sines",
      latex: "\\sin x + \\sin y = 2\\sin\\tfrac{x+y}{2}\\cos\\tfrac{x-y}{2}, \\quad \\sin x - \\sin y = 2\\cos\\tfrac{x+y}{2}\\sin\\tfrac{x-y}{2}",
    },
    {
      label: "Product to sum",
      latex: "2\\cos x\\cos y = \\cos(x+y) + \\cos(x-y), \\quad -2\\sin x\\sin y = \\cos(x+y) - \\cos(x-y)",
    },
    {
      label: "Product to sum, mixed",
      latex: "2\\sin x\\cos y = \\sin(x+y) + \\sin(x-y), \\quad 2\\cos x\\sin y = \\sin(x+y) - \\sin(x-y)",
    },
  ],
  derivations: [
    {
      title: "cos (x + y) = cos x cos y − sin x sin y",
      steps: [
        "On the unit circle take P₁(cos x, sin x), P₂(cos(x + y), sin(x + y)), P₃(cos(−y), sin(−y)) and P₄(1, 0).",
        "Triangles P₁OP₃ and P₂OP₄ are congruent, so P₁P₃ = P₂P₄.",
        "Distance formula: P₁P₃² = 2 − 2(cos x cos y − sin x sin y) and P₂P₄² = 2 − 2 cos(x + y).",
        "Equating gives cos(x + y) = cos x cos y − sin x sin y.",
      ],
    },
    {
      title: "The other sum and difference formulas",
      steps: [
        "Replace y by −y: cos(x − y) = cos x cos y + sin x sin y.",
        "Put x = π/2 and y = x in it: cos(π/2 − x) = sin x, and so sin(π/2 − x) = cos x.",
        "sin(x + y) = cos(π/2 − (x + y)) = cos((π/2 − x) − y), which expands to sin x cos y + cos x sin y.",
        "Divide sin(x + y) by cos(x + y) and then numerator and denominator by cos x cos y to get tan(x + y).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Unit circle definition",
      labels: [
        "Unit circle with centre at the origin",
        "Point P(a, b) at angle x from the positive x-axis",
        "cos x = a, sin x = b",
        "Right triangle OMP gives a² + b² = 1",
      ],
    },
    {
      title: "Graphs of sin x and cos x",
      labels: [
        "Both lie between −1 and 1",
        "Both repeat after 2π",
        "sin x is zero at multiples of π",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Degree mode in a radian question",
      body: "In \\(l = r\\theta\\), θ must be in **radians**. Convert degrees with \\(\\frac{\\pi}{180}\\) first.",
    },
    {
      title: "Ignoring the quadrant",
      body: "\\(\\sin^2 x = 1 - \\cos^2 x\\) gives ± a value. Pick the sign from the quadrant x lies in.",
    },
    {
      title: "Splitting the function",
      body: "\\(\\sin(x + y) \\neq \\sin x + \\sin y\\). Use the expansion formula.",
    },
    {
      title: "Sign in the cos expansion",
      body: "\\(\\cos(x + y)\\) has a **minus**: \\(\\cos x\\cos y - \\sin x\\sin y\\). The signs are the opposite of the sin expansion.",
    },
    {
      title: "Domain of tan and sec",
      body: "tan x and sec x are undefined at odd multiples of \\(\\frac{\\pi}{2}\\); cot x and cosec x at multiples of π.",
    },
  ],
};

export default sheet;
