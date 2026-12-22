import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IT_RULES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Inverse Trigonometric Functions",
  title: "Properties of Inverse Trigonometric Functions",
  oneLineDefinition:
    "An inverse function undoes its own ratio only inside its principal branch, so a proof substitutes a ratio for x, simplifies with a trigonometric formula, and then shows the angle stays in the branch.",
  whyItMatters:
    "6 questions, the larger page of this chapter: 2 in 2020, 2 in 2023, 1 in 2025 and 1 in 2026. Five are written proofs or equations and one is a 2020 one-mark value. 2026 asked NCERT's Example 3, sin⁻¹(2x√(1 − x²)) = 2 sin⁻¹x. 2025 asked the proof tan⁻¹(1/2) + tan⁻¹(1/3) = π/4, and 2023 asked sin(sin⁻¹(1/5) + cos⁻¹x) = 1 with sin⁻¹(3/5) − sin⁻¹(8/17) = cos⁻¹(84/85) as its OR. The 2020 paper, on the old syllabus, asked the equation sin⁻¹x + sin⁻¹2x = π/3 and the value of 2 tan(tan⁻¹x + tan⁻¹x³).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmit-cancel",
      name: "Proofs by substitution and the cancelling rule",
      intuition:
        "Some expressions in x are a double angle formula in hiding. Put x equal to sin θ, cos θ or tan θ and the whole expression turns into one ratio of 2θ. The outer inverse then cancels that ratio, but only if 2θ sits inside its branch, and checking that is the step examiners look for.",
      definition:
        "- **The cancelling rule:** \\(\\sin(\\sin^{-1}x) = x\\) for \\(-1 \\le x \\le 1\\), and \\(\\sin^{-1}(\\sin\\theta) = \\theta\\) only for \\(-\\dfrac{\\pi}{2} \\le \\theta \\le \\dfrac{\\pi}{2}\\). Each function follows this rule with its own branch.\n" +
        "- Step 1: choose the substitution. \\(\\sqrt{1 - x^2}\\) suggests \\(x = \\sin\\theta\\) or \\(x = \\cos\\theta\\); \\(1 + x^2\\) or \\(1 - x^2\\) beside \\(2x\\) suggests \\(x = \\tan\\theta\\).\n" +
        "- Step 2: from the interval printed for x, write the interval for \\(\\theta\\).\n" +
        "- Step 3: write the expression as one ratio of \\(2\\theta\\) (or \\(3\\theta\\)) with a multiple angle formula.\n" +
        "- Step 4: show that \\(2\\theta\\) lies in the branch of the outer function, then cancel.\n" +
        "- Step 5: put \\(\\theta\\) back in terms of x.",
      formula: {
        label: "Cancelling inside the branch",
        latex: "\\cos^{-1}(\\cos\\theta) = \\theta \\;\\text{ for }\\; 0 \\le \\theta \\le \\pi",
      },
      authoredExample: {
        prompt: "Prove that \\(\\cos^{-1}\\left(1 - 2x^2\\right) = 2\\sin^{-1}x\\) for \\(0 \\le x \\le 1\\).",
        steps: [
          "Let \\(x = \\sin\\theta\\), so \\(\\theta = \\sin^{-1}x\\). Since \\(0 \\le x \\le 1\\), \\(0 \\le \\theta \\le \\dfrac{\\pi}{2}\\).",
          "\\(1 - 2x^2 = 1 - 2\\sin^2\\theta = \\cos 2\\theta\\).",
          "From the interval of \\(\\theta\\), \\(0 \\le 2\\theta \\le \\pi\\), which is the branch of cos⁻¹.",
          "So \\(\\cos^{-1}\\left(1 - 2x^2\\right) = \\cos^{-1}(\\cos 2\\theta) = 2\\theta = 2\\sin^{-1}x\\).",
        ],
        answer: "\\(\\cos^{-1}\\left(1 - 2x^2\\right) = 2\\sin^{-1}x\\) for \\(0 \\le x \\le 1\\).",
      },
      selfCheckExample: {
        prompt: "If \\(x = \\tan\\theta\\) and \\(-1 < x < 1\\), in which interval does \\(2\\theta\\) lie, and is \\(\\tan^{-1}(\\tan 2\\theta) = 2\\theta\\)?",
        steps: ["\\(-1 < \\tan\\theta < 1\\) gives \\(-\\dfrac{\\pi}{4} < \\theta < \\dfrac{\\pi}{4}\\)."],
        answer: "\\(-\\dfrac{\\pi}{2} < 2\\theta < \\dfrac{\\pi}{2}\\), inside the branch of tan⁻¹, so yes.",
      },
      practiceSet: [
        { prompt: "Find \\(\\cos^{-1}\\left(\\cos\\dfrac{5\\pi}{4}\\right)\\).", answer: "\\(\\dfrac{5\\pi}{4}\\) is outside \\([0, \\pi]\\). \\(\\cos\\dfrac{5\\pi}{4} = -\\dfrac{1}{\\sqrt{2}} = \\cos\\dfrac{3\\pi}{4}\\), so the value is \\(\\dfrac{3\\pi}{4}\\)." },
        { prompt: "Find \\(\\tan^{-1}\\left(\\tan\\dfrac{5\\pi}{6}\\right)\\).", answer: "\\(\\tan\\dfrac{5\\pi}{6} = -\\dfrac{1}{\\sqrt{3}} = \\tan\\left(-\\dfrac{\\pi}{6}\\right)\\), so the value is \\(-\\dfrac{\\pi}{6}\\)." },
        { prompt: "Which substitution suits \\(\\tan^{-1}\\dfrac{2x}{1 - x^2}\\), and what does \\(\\dfrac{2x}{1 - x^2}\\) become?", answer: "\\(x = \\tan\\theta\\); then \\(\\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta} = \\tan 2\\theta\\)." },
      ],
      pyqExampleId: "6337508e-4e7c-4838-b4f9-7d4db602c7a1",
      traps: [
        {
          title: "Cancelling without the interval line",
          body: "Writing \\(\\sin^{-1}(\\sin 2\\theta) = 2\\theta\\) is correct only when \\(2\\theta\\) lies in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). The interval printed with x is there so you can show this. A proof that skips it loses a step mark.",
        },
        {
          title: "Cancelling outside the branch",
          body: "\\(\\sin^{-1}\\left(\\sin\\dfrac{4\\pi}{5}\\right)\\) is not \\(\\dfrac{4\\pi}{5}\\). Since \\(\\sin\\dfrac{4\\pi}{5} = \\sin\\dfrac{\\pi}{5}\\) and \\(\\dfrac{\\pi}{5}\\) is in the branch, the value is \\(\\dfrac{\\pi}{5}\\).",
        },
        {
          title: "Using the wrong half of the domain",
          body: "NCERT's Example 3 has two parts. Near x = 0 the substitution \\(x = \\sin\\theta\\) gives \\(2\\sin^{-1}x\\); near x = 1 the book puts \\(x = \\cos\\theta\\) and gets \\(2\\cos^{-1}x\\). The interval printed in the question tells you which one to prove.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmit-pairs",
      name: "Complementary pairs and minus signs (old syllabus)",
      intuition:
        "In a right triangle, the side opposite one acute angle is the side next to the other, so a number that is the sine of one angle is the cosine of its partner, and the partners make 90° together. That is why sin⁻¹ and cos⁻¹ of one number always total π/2. tan⁻¹ with cot⁻¹, and sec⁻¹ with cosec⁻¹, pair up the same way.",
      definition:
        "- **Asked by Rajasthan in 2023; the present NCERT book no longer states these results.** Learn the statements and the short proof, and give them less time than the book's own examples.\n" +
        "- \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) for \\(-1 \\le x \\le 1\\).\n" +
        "- \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\) for every real x, and \\(\\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\dfrac{\\pi}{2}\\) for \\(|x| \\ge 1\\).\n" +
        "- Proof of the first: let \\(\\cos^{-1}x = \\theta\\), with \\(0 \\le \\theta \\le \\pi\\). Then \\(x = \\cos\\theta = \\sin\\left(\\dfrac{\\pi}{2} - \\theta\\right)\\).\n" +
        "- As \\(\\dfrac{\\pi}{2} - \\theta\\) lies in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\), \\(\\sin^{-1}x = \\dfrac{\\pi}{2} - \\theta\\). Add the two lines.\n" +
        "- If a sine, cosine or tangent of a sum equals 1, 0 or another standard value, first write what the sum of the angles must be, then use the pair.",
      formula: {
        label: "The three pairs",
        latex: "\\sin^{-1}x + \\cos^{-1}x = \\tan^{-1}x + \\cot^{-1}x = \\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "Solve \\(\\sin^{-1}x - \\cos^{-1}x = \\dfrac{\\pi}{6}\\).",
        steps: [
          "The pair gives \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\).",
          "Adding the two equations: \\(2\\sin^{-1}x = \\dfrac{\\pi}{2} + \\dfrac{\\pi}{6} = \\dfrac{2\\pi}{3}\\), so \\(\\sin^{-1}x = \\dfrac{\\pi}{3}\\).",
          "\\(x = \\sin\\dfrac{\\pi}{3} = \\dfrac{\\sqrt{3}}{2}\\). Check: \\(\\cos^{-1}\\dfrac{\\sqrt{3}}{2} = \\dfrac{\\pi}{6}\\) and \\(\\dfrac{\\pi}{3} - \\dfrac{\\pi}{6} = \\dfrac{\\pi}{6}\\).",
        ],
        answer: "\\(x = \\dfrac{\\sqrt{3}}{2}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\sin^{-1}x = \\dfrac{2\\pi}{9}\\), find \\(\\cos^{-1}x\\).",
        steps: ["\\(\\cos^{-1}x = \\dfrac{\\pi}{2} - \\dfrac{2\\pi}{9} = \\dfrac{9\\pi - 4\\pi}{18}\\)."],
        answer: "\\(\\dfrac{5\\pi}{18}\\)",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\sec^{-1}2 + \\operatorname{cosec}^{-1}2\\).", answer: "\\(\\dfrac{\\pi}{3} + \\dfrac{\\pi}{6} = \\dfrac{\\pi}{2}\\), as the pair says." },
        { prompt: "Find the value of \\(\\cos^{-1}\\left(-\\dfrac{3}{7}\\right) + \\cos^{-1}\\dfrac{3}{7}\\).", answer: "\\(\\pi\\), because \\(\\cos^{-1}(-x) = \\pi - \\cos^{-1}x\\)." },
      ],
      pyqExampleId: "cde25cea-a3c3-4128-ae05-5cbdefd02a7f",
      traps: [
        {
          title: "Pairing the wrong two functions",
          body: "sin⁻¹ goes with cos⁻¹, tan⁻¹ with cot⁻¹, and sec⁻¹ with cosec⁻¹. sin⁻¹x and cosec⁻¹x do not add to \\(\\dfrac{\\pi}{2}\\).",
        },
        {
          title: "Using the pair outside its domain",
          body: "\\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) needs \\(-1 \\le x \\le 1\\), and the sec⁻¹ and cosec⁻¹ pair needs \\(|x| \\ge 1\\). An answer for x outside these limits is not a solution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmit-triangle",
      name: "Sums of two inverses through a right triangle",
      intuition:
        "If A is sin⁻¹ of a fraction, a right triangle with that opposite side and hypotenuse gives every other ratio of A. With the sine and cosine of two angles known, the formulas for cos(A − B) or sin(A + B) give the ratio of the combined angle, and one inverse turns it back into an angle.",
      definition:
        "- For \\(A = \\sin^{-1}p\\) with \\(0 < p < 1\\): A is acute and \\(\\cos A = \\sqrt{1 - p^2}\\). For \\(B = \\cos^{-1}q\\) with \\(0 < q < 1\\): \\(\\sin B = \\sqrt{1 - q^2}\\).\n" +
        "- Use \\(\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B\\) or \\(\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B\\).\n" +
        "- Finish with the branch: if A and B are both acute, \\(A + B\\) and \\(A - B\\) lie in \\([0, \\pi]\\) (for \\(A \\ge B\\)), so cos⁻¹ of their cosine gives them back.\n" +
        "- **Equations:** move one term across, take the sine of both sides, square, and keep only the root that fits the original equation.\n" +
        "- The present book's Miscellaneous Exercise (Q4 to Q7) asks proofs of this kind.",
      formula: {
        label: "Cosine of a sum",
        latex: "\\cos(A + B) = \\cos A\\cos B - \\sin A\\sin B",
      },
      authoredExample: {
        prompt: "Prove that \\(\\sin^{-1}\\dfrac{7}{25} + \\cos^{-1}\\dfrac{4}{5} = \\cos^{-1}\\dfrac{3}{5}\\).",
        steps: [
          "Let \\(A = \\sin^{-1}\\dfrac{7}{25}\\), so \\(\\sin A = \\dfrac{7}{25}\\) and \\(\\cos A = \\sqrt{1 - \\dfrac{49}{625}} = \\dfrac{24}{25}\\).",
          "Let \\(B = \\cos^{-1}\\dfrac{4}{5}\\), so \\(\\cos B = \\dfrac{4}{5}\\) and \\(\\sin B = \\dfrac{3}{5}\\).",
          "\\(\\cos(A + B) = \\dfrac{24}{25}\\cdot\\dfrac{4}{5} - \\dfrac{7}{25}\\cdot\\dfrac{3}{5} = \\dfrac{96 - 21}{125} = \\dfrac{75}{125} = \\dfrac{3}{5}\\).",
          "A and B are acute, so \\(A + B\\) lies in \\((0, \\pi)\\), inside the branch of cos⁻¹. Hence \\(A + B = \\cos^{-1}\\dfrac{3}{5}\\).",
        ],
        answer: "\\(\\sin^{-1}\\dfrac{7}{25} + \\cos^{-1}\\dfrac{4}{5} = \\cos^{-1}\\dfrac{3}{5}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sin\\left(\\cos^{-1}\\dfrac{20}{29}\\right)\\).",
        steps: ["The angle is acute, so its sine is \\(\\sqrt{1 - \\dfrac{400}{841}} = \\sqrt{\\dfrac{441}{841}}\\)."],
        answer: "\\(\\dfrac{21}{29}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\sin\\left(2\\cos^{-1}\\dfrac{3}{5}\\right)\\).", answer: "With \\(\\cos A = \\dfrac{3}{5}\\), \\(\\sin A = \\dfrac{4}{5}\\), so \\(\\sin 2A = 2\\cdot\\dfrac{4}{5}\\cdot\\dfrac{3}{5} = \\dfrac{24}{25}\\)." },
        { prompt: "Solve \\(\\sin^{-1}2x + \\sin^{-1}x = \\dfrac{\\pi}{2}\\).", answer: "\\(\\sin^{-1}2x = \\dfrac{\\pi}{2} - \\sin^{-1}x\\). Taking the sine, \\(2x = \\cos(\\sin^{-1}x) = \\sqrt{1 - x^2}\\), so \\(5x^2 = 1\\). The left side \\(2x\\) equals a square root, so x is positive: \\(x = \\dfrac{1}{\\sqrt{5}}\\)." },
      ],
      pyqExampleId: "31272092-ed87-46e2-ad0b-3178555dff5f",
      traps: [
        {
          title: "The sign inside cos(A − B)",
          body: "\\(\\cos(A - B) = \\cos A\\cos B + \\sin A\\sin B\\), with a plus. The minus belongs to \\(\\cos(A + B)\\). Swapping them gives a cosine that matches neither side.",
        },
        {
          title: "Keeping the root that squaring added",
          body: "Squaring both sides of an equation can bring in a root that does not satisfy it. Put each root back, or use the sign of the angles: a positive right side such as \\(\\dfrac{\\pi}{2}\\) cannot come from two negative sin⁻¹ values.",
        },
        {
          title: "No branch line at the end",
          body: "Finding \\(\\cos(A + B)\\) is not yet the proof. Say why \\(A + B\\) lies in \\([0, \\pi]\\); only then does cos⁻¹ of that cosine equal \\(A + B\\). For a sin⁻¹ answer you would need the angle in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\) instead.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmit-sum",
      name: "The tan⁻¹ addition formula (old syllabus)",
      intuition:
        "Read the formula for tan(A + B) from right to left and it joins two tan⁻¹ terms into one. The denominator 1 − xy is the part that is easy to forget, and the condition xy < 1 tells you when the plain formula is safe.",
      definition:
        "- **Asked in 2020 (old syllabus) and 2025; the present NCERT book does not state it.** It is short to learn, so keep it ready for a proof.\n" +
        "- \\(\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\dfrac{x + y}{1 - xy}\\) when \\(xy < 1\\).\n" +
        "- \\(\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\dfrac{x - y}{1 + xy}\\) when \\(xy > -1\\).\n" +
        "- Where it comes from: put \\(x = \\tan A\\), \\(y = \\tan B\\) and use \\(\\tan(A + B) = \\dfrac{\\tan A + \\tan B}{1 - \\tan A\\tan B}\\).\n" +
        "- When a question asks only for the tan of a sum, use the tan(A + B) formula straight away and simplify.\n" +
        "- In a proof, state the check on xy before you use the formula.",
      formula: {
        label: "Sum and difference of two tan⁻¹",
        latex: "\\tan^{-1}x \\pm \\tan^{-1}y = \\tan^{-1}\\frac{x \\pm y}{1 \\mp xy}",
      },
      authoredExample: {
        prompt: "Prove that \\(\\tan^{-1}\\dfrac{2}{11} + \\tan^{-1}\\dfrac{7}{24} = \\tan^{-1}\\dfrac{1}{2}\\).",
        steps: [
          "\\(xy = \\dfrac{2}{11}\\cdot\\dfrac{7}{24} = \\dfrac{14}{264} < 1\\), so the sum formula applies.",
          "\\(x + y = \\dfrac{48 + 77}{264} = \\dfrac{125}{264}\\) and \\(1 - xy = \\dfrac{250}{264}\\).",
          "\\(\\dfrac{x + y}{1 - xy} = \\dfrac{125}{250} = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(\\tan^{-1}\\dfrac{2}{11} + \\tan^{-1}\\dfrac{7}{24} = \\tan^{-1}\\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\tan^{-1}5 - \\tan^{-1}3\\) as one tan⁻¹.",
        steps: ["\\(xy = 15 > -1\\), and \\(\\dfrac{5 - 3}{1 + 15} = \\dfrac{2}{16}\\)."],
        answer: "\\(\\tan^{-1}\\dfrac{1}{8}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\tan^{-1}4x + \\tan^{-1}6x = \\dfrac{\\pi}{4}\\).", answer: "\\(\\dfrac{10x}{1 - 24x^2} = 1\\) gives \\(24x^2 + 10x - 1 = 0\\), so \\(x = \\dfrac{1}{12}\\) or \\(x = -\\dfrac{1}{2}\\). For \\(x = -\\dfrac{1}{2}\\) both angles are negative and cannot add to \\(\\dfrac{\\pi}{4}\\), so \\(x = \\dfrac{1}{12}\\)." },
        { prompt: "Find \\(\\tan\\left(\\tan^{-1}\\dfrac{1}{4} + \\tan^{-1}\\dfrac{2}{9}\\right)\\).", answer: "\\(\\dfrac{\\frac{1}{4} + \\frac{2}{9}}{1 - \\frac{2}{36}} = \\dfrac{17/36}{34/36} = \\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "7c326884-301f-4c35-b38f-aa170152a9e4",
      traps: [
        {
          title: "Adding the inputs",
          body: "\\(\\tan^{-1}x + \\tan^{-1}y\\) is not \\(\\tan^{-1}(x + y)\\). The fraction always has \\(1 - xy\\) below it.",
        },
        {
          title: "Ignoring xy < 1",
          body: "\\(\\tan^{-1}2 + \\tan^{-1}3\\) has \\(xy = 6\\). The plain formula would give \\(\\tan^{-1}(-1) = -\\dfrac{\\pi}{4}\\), yet two positive angles cannot add to a negative one. The true value is \\(\\dfrac{3\\pi}{4}\\).",
        },
      ],
    },
  ],
};
