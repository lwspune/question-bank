import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_IT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Principal Values and Properties of Inverse Trigonometric Functions",
  title: "Principal Values and Properties of Inverse Trigonometric Functions",
  oneLineDefinition:
    "Each inverse trigonometric function returns an angle from one fixed principal branch; the complementary sums, odd and even rules and a right triangle answer almost every question.",
  whyItMatters:
    "The whole chapter is this one page: 6 questions, at least one every year from 2023 to 2026, half of them MODERATE. Two use the complementary sums (one a given sum, one a range), two use the properties to decide oddness or solve an equation, one turns an inverse function into an algebraic one through a triangle, and one matches functions to their principal ranges.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetmit-branches",
      name: "Domains and principal value branches",
      intuition:
        "A trigonometric function repeats, so it has no inverse on its whole domain. We pick one stretch where it takes every value exactly once and invert it there. That stretch is the principal value branch, and the inverse function always answers with an angle from it. Learn the six branches as three pairs: sine with cosecant, cosine with secant, tangent with cotangent.",
      definition:
        "- Sine, cosecant and tangent use a branch around 0; cosine, secant and cotangent use a branch starting at 0.\n" +
        "- A closed end means the value is reached; tangent and cotangent never reach their end points, so their branches are open.\n" +
        "- Cosecant and secant leave out the one angle where sine or cosine is 0, so their branches have a single point removed.\n" +
        "- The **principal value** of an expression such as \\(\\sin^{-1}(-\\tfrac{1}{2})\\) is the angle in the branch, here \\(-\\tfrac{\\pi}{6}\\), never \\(\\tfrac{7\\pi}{6}\\).",
      table: {
        columns: ["Function", "Domain", "Principal range"],
        rows: [
          { cells: ["sin⁻¹ x", "[−1, 1]", "[−π/2, π/2]"] },
          { cells: ["cos⁻¹ x", "[−1, 1]", "[0, π]"] },
          { cells: ["tan⁻¹ x", "all real x", "(−π/2, π/2)"] },
          { cells: ["cot⁻¹ x", "all real x", "(0, π)"] },
          { cells: ["cosec⁻¹ x", "x ≤ −1 or x ≥ 1", "[−π/2, π/2] without 0"] },
          { cells: ["sec⁻¹ x", "x ≤ −1 or x ≥ 1", "[0, π] without π/2"] },
        ],
      },
      selfCheckExample: {
        prompt: "Find the principal value of \\(\\cos^{-1}\\left(-\\dfrac{1}{2}\\right)\\).",
        steps: [
          "The answer must lie in [0, π].",
          "\\(\\cos\\dfrac{2\\pi}{3} = -\\dfrac{1}{2}\\), and \\(\\dfrac{2\\pi}{3}\\) is in [0, π].",
        ],
        answer: "\\(\\dfrac{2\\pi}{3}\\)",
      },
      practiceSet: [
        { prompt: "What is the principal value of \\(\\tan^{-1}(-1)\\)?", answer: "\\(-\\dfrac{\\pi}{4}\\)" },
        { prompt: "What is the domain of \\(\\sin^{-1}(2x)\\)?", answer: "\\(-\\tfrac{1}{2} \\le x \\le \\tfrac{1}{2}\\)" },
        { prompt: "Which inverse function has the branch (0, π)?", answer: "cot⁻¹ x" },
      ],
      pyqExampleId: "37eebc70-2dc1-4de6-9b9a-011653de40b4",
      traps: [
        {
          title: "Open ends for tangent and cotangent",
          body: "tan⁻¹ x never equals ±π/2 and cot⁻¹ x never equals 0 or π, so their branches are open intervals. Sine and cosine branches are closed.",
        },
        {
          title: "Answer from the branch only",
          body: "sin(7π/6) is also −1/2, but sin⁻¹(−1/2) is −π/6. An inverse function returns only the angle in its principal branch.",
        },
        {
          title: "Cosecant and secant lose one point",
          body: "cosec⁻¹ x skips 0 and sec⁻¹ x skips π/2, since cosecant and secant are undefined there. Do not confuse these punctured branches with the full sine and cosine ones.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmit-triangle",
      name: "Converting through a right triangle",
      intuition:
        "An expression such as cos(sin⁻¹x) asks for a trigonometric ratio of an angle whose sine you already know. Draw a right triangle with that angle, label two sides from the given ratio, find the third by Pythagoras and read off the ratio you want. On the principal branches the needed signs come out positive, so the triangle gives the answer directly.",
      definition:
        "- Let θ be the inverse expression, so θ = sin⁻¹x means sin θ = x: opposite x, hypotenuse 1, adjacent \\(\\sqrt{1 - x^2}\\).\n" +
        "- θ = tan⁻¹x means opposite x and adjacent 1, so the hypotenuse is \\(\\sqrt{1 + x^2}\\).\n" +
        "- θ = cos⁻¹x means adjacent x and hypotenuse 1.\n" +
        "- Then read the wanted ratio from the triangle, and state the values of x for which it is defined.",
      formula: {
        label: "Triangle conversions",
        latex:
          "\\cos(\\sin^{-1}x) = \\sqrt{1 - x^2}, \\qquad \\tan(\\sin^{-1}x) = \\frac{x}{\\sqrt{1 - x^2}}, \\qquad \\cos(\\tan^{-1}x) = \\frac{1}{\\sqrt{1 + x^2}}",
      },
      authoredExample: {
        prompt: "Write \\(\\cos(\\sin^{-1}x)\\) as an algebraic expression in x, for \\(|x| \\le 1\\).",
        steps: [
          "Let θ = sin⁻¹x, so sin θ = x: opposite x, hypotenuse 1.",
          "Adjacent \\(= \\sqrt{1 - x^2}\\), and θ lies in [−π/2, π/2], where cosine is not negative.",
          "\\(\\cos\\theta = \\dfrac{\\sqrt{1 - x^2}}{1}\\).",
        ],
        answer: "\\(\\sqrt{1 - x^2}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\tan(\\cos^{-1}x)\\) in terms of x, for \\(0 < x \\le 1\\).",
        steps: [
          "Let θ = cos⁻¹x: adjacent x, hypotenuse 1, opposite \\(\\sqrt{1 - x^2}\\).",
          "\\(\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).",
        ],
        answer: "\\(\\dfrac{\\sqrt{1 - x^2}}{x}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\cos\\left(\\tan^{-1}\\dfrac{3}{4}\\right)\\).", answer: "\\(\\dfrac{4}{5}\\)" },
        { prompt: "Find \\(\\sin\\left(\\cos^{-1}\\dfrac{5}{13}\\right)\\).", answer: "\\(\\dfrac{12}{13}\\)" },
        { prompt: "Find \\(\\sec(\\tan^{-1}x)\\) in terms of x.", answer: "\\(\\sqrt{1 + x^2}\\)" },
      ],
      pyqExampleId: "7a196e0d-db92-40b2-9869-bb893eb213db",
      traps: [
        {
          title: "Label from the inverse, not the outer ratio",
          body: "The inner inverse function fixes which two sides you know. The outer function only tells you which ratio to read off at the end.",
        },
        {
          title: "Tangent's hypotenuse has a plus",
          body: "With opposite x and adjacent 1, the hypotenuse is the square root of 1 + x², not 1 − x². The minus sign belongs to the sine and cosine triangles.",
        },
        {
          title: "Check the domain at the end",
          body: "tan(cos⁻¹x) divides by x, so it is undefined at x = 0 even though cos⁻¹0 exists. State where your expression holds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmit-complementary",
      name: "Complementary sums",
      intuition:
        "sin⁻¹x and cos⁻¹x are the two acute angles of the same right triangle when x is positive, and the identity carries over to every x in [−1, 1]: they always add to a right angle. The same is true of tan⁻¹ and cot⁻¹, and of sec⁻¹ and cosec⁻¹. Most sum questions turn into one line once you replace one function by its partner.",
      definition:
        "- \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) for \\(-1 \\le x \\le 1\\).\n" +
        "- \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\) for every real x.\n" +
        "- \\(\\sec^{-1}x + \\text{cosec}^{-1}x = \\dfrac{\\pi}{2}\\) for \\(|x| \\ge 1\\).\n" +
        "- Given a sum of two sines, the sum of the two matching cosines is π minus it. For a range question, replace the complementary pair by π/2 and let the rest run over its branch.",
      formula: {
        label: "Complementary sums",
        latex:
          "\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}, \\qquad \\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}, \\qquad \\sec^{-1}x + \\text{cosec}^{-1}x = \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "If \\(\\cos^{-1}x + \\cos^{-1}y = \\dfrac{3\\pi}{4}\\), find \\(\\sin^{-1}x + \\sin^{-1}y\\).",
        steps: [
          "\\(\\sin^{-1}x = \\dfrac{\\pi}{2} - \\cos^{-1}x\\) and the same for y.",
          "Sum: \\(\\pi - \\dfrac{3\\pi}{4} = \\dfrac{\\pi}{4}\\).",
        ],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find the range of \\(\\sin^{-1}x + \\cos^{-1}x + \\tan^{-1}x\\).",
        steps: [
          "The expression needs \\(-1 \\le x \\le 1\\), and there the first two add to \\(\\dfrac{\\pi}{2}\\).",
          "For x in [−1, 1], \\(\\tan^{-1}x\\) runs from \\(-\\dfrac{\\pi}{4}\\) to \\(\\dfrac{\\pi}{4}\\).",
        ],
        answer: "\\(\\left[\\dfrac{\\pi}{4}, \\dfrac{3\\pi}{4}\\right]\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\tan^{-1}5 + \\cot^{-1}5\\).", answer: "\\(\\dfrac{\\pi}{2}\\)" },
        { prompt: "If \\(\\sin^{-1}x = \\dfrac{\\pi}{5}\\), find \\(\\cos^{-1}x\\).", answer: "\\(\\dfrac{3\\pi}{10}\\)" },
        { prompt: "Find \\(\\sin\\left(\\sin^{-1}\\dfrac{1}{3} + \\cos^{-1}\\dfrac{1}{3}\\right)\\).", answer: "1" },
      ],
      pyqExampleId: "50c36f98-0a9c-4e21-953a-1ae51b47e913",
      traps: [
        {
          title: "Two pairs make π, not π/2",
          body: "Each complementary pair adds to π/2, so the cosines of two numbers sum to π minus the sines of the same two numbers. Do not subtract from π/2.",
        },
        {
          title: "The sum fixes the domain",
          body: "A sum containing sin⁻¹x exists only for x in [−1, 1]. Every other term must be ranged over that interval, not over all reals.",
        },
        {
          title: "Same argument only",
          body: "The identities need the same x inside both functions. sin⁻¹x + cos⁻¹y is not π/2 unless x = y.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmit-equations",
      name: "Odd functions, reciprocal arguments and equations",
      intuition:
        "sin⁻¹ and tan⁻¹ are odd: a negative input gives the negative angle. cos⁻¹ and cot⁻¹ are not: they reflect about π/2 instead. For a positive argument, cotangent of a number is tangent of its reciprocal, so an equation mixing tan⁻¹ and cot⁻¹ can be put entirely in tan⁻¹. Since tan⁻¹ is one-one, equal tan⁻¹ values mean equal arguments, and the equation becomes algebra.",
      definition:
        "- Odd: \\(\\sin^{-1}(-x) = -\\sin^{-1}x\\), \\(\\tan^{-1}(-x) = -\\tan^{-1}x\\).\n" +
        "- Reflected: \\(\\cos^{-1}(-x) = \\pi - \\cos^{-1}x\\), \\(\\cot^{-1}(-x) = \\pi - \\cot^{-1}x\\).\n" +
        "- Reciprocal: \\(\\cot^{-1}x = \\tan^{-1}\\dfrac{1}{x}\\) for \\(x > 0\\), so \\(\\tan^{-1}\\dfrac{1}{x} = \\dfrac{\\pi}{2} - \\tan^{-1}x\\) for \\(x > 0\\).\n" +
        "- Sum: \\(\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\dfrac{x + y}{1 - xy}\\) when \\(xy < 1\\).\n" +
        "- Every inverse trigonometric function is monotonic on its domain: tan⁻¹ and sin⁻¹ increase, cos⁻¹ and cot⁻¹ decrease. The derivative of tan⁻¹x is \\(\\dfrac{1}{1 + x^2}\\).\n" +
        "- After solving, check each root in the original equation: a substitution such as \\(t = a^x\\) needs t > 0.",
      formula: {
        label: "Properties",
        latex:
          "\\tan^{-1}(-x) = -\\tan^{-1}x, \\qquad \\cos^{-1}(-x) = \\pi - \\cos^{-1}x, \\qquad \\cot^{-1}x = \\tan^{-1}\\frac{1}{x}\\ (x > 0), \\qquad \\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\frac{x + y}{1 - xy}\\ (xy < 1)",
      },
      authoredExample: {
        prompt: "Solve \\(\\tan^{-1}2x + \\tan^{-1}3x = \\dfrac{\\pi}{4}\\).",
        steps: [
          "Sum rule: \\(\\tan^{-1}\\dfrac{5x}{1 - 6x^2} = \\dfrac{\\pi}{4}\\), so \\(\\dfrac{5x}{1 - 6x^2} = 1\\).",
          "\\(6x^2 + 5x - 1 = 0\\), so \\((6x - 1)(x + 1) = 0\\): \\(x = \\dfrac{1}{6}\\) or \\(x = -1\\).",
          "At x = −1 both terms are negative, so their sum cannot be π/4: reject it.",
        ],
        answer: "\\(x = \\dfrac{1}{6}\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(g(x) = \\sin^{-1}x + \\tan^{-1}x\\) odd or even on [−1, 1], and is it increasing?",
        steps: [
          "Both terms are odd, so \\(g(-x) = -g(x)\\): odd.",
          "Both terms increase on [−1, 1], so their sum increases.",
        ],
        answer: "Odd and strictly increasing",
      },
      practiceSet: [
        { prompt: "Find \\(\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) - \\cos^{-1}\\dfrac{1}{2}\\).", answer: "\\(\\dfrac{\\pi}{3}\\)" },
        { prompt: "Write \\(\\cot^{-1}\\dfrac{1}{4}\\) using tan⁻¹.", answer: "\\(\\tan^{-1}4\\)" },
        { prompt: "Find \\(\\tan^{-1}\\dfrac{1}{2} + \\tan^{-1}\\dfrac{1}{3}\\).", answer: "\\(\\dfrac{\\pi}{4}\\)" },
      ],
      pyqExampleId: "f8938ddf-13f0-49ae-ae10-7bcfdbac4054",
      traps: [
        {
          title: "cos⁻¹ is not odd",
          body: "cos⁻¹(−x) is π − cos⁻¹x, not −cos⁻¹x. A negative angle is never in the cosine branch [0, π].",
        },
        {
          title: "The reciprocal rule needs x > 0",
          body: "cot⁻¹x equals tan⁻¹(1/x) only for positive x. For negative x, tan⁻¹(1/x) is negative while cot⁻¹x lies in (0, π), so they differ by π.",
        },
        {
          title: "Check roots after squaring out",
          body: "Clearing fractions can bring in a root that the original equation rejects. Put each root back, and remember a power such as aˣ is always positive.",
        },
      ],
    },
  ],
};
