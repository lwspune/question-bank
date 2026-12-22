import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_TG_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Identities and Complementary Angles",
  title: "Identities and Complementary Angles",
  oneLineDefinition:
    "Three Pythagorean identities, the habit of rewriting in sin and cos, and the rule that a ratio of an angle equals the co-ratio of its complement settle every simplification RRB set here.",
  whyItMatters:
    "Nine questions in the bank, each from a different shift. Six ask you to simplify or evaluate an expression, or to pick the option equal to it, and three turn on complementary or allied angles. A strong student answers most of them by putting a standard angle into the expression and into the options, then confirms with the identity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrutgid-pythag",
      name: "sin² + cos² = 1 and its two partners",
      intuition:
        "Pythagoras on a right triangle with hypotenuse 1 gives sin²θ + cos²θ = 1. Divide that line by cos²θ and the sec and tan identity appears; divide it by sin²θ and the cosec and cot identity appears. Three facts, one source.",
      definition:
        "- \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).\n" +
        "- Divide by \\(\\cos^2\\theta\\): \\(\\tan^2\\theta + 1 = \\sec^2\\theta\\), so \\(\\sec^2\\theta - \\tan^2\\theta = 1\\).\n" +
        "- Divide by \\(\\sin^2\\theta\\): \\(1 + \\cot^2\\theta = \\text{cosec}^2\\theta\\), so \\(\\text{cosec}^2\\theta - \\cot^2\\theta = 1\\).\n" +
        "- Each one is also a difference of squares: \\(\\sin^2\\theta = (1 - \\cos\\theta)(1 + \\cos\\theta)\\) and \\((\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1\\).\n" +
        "- **Speed move:** when the answer is a plain number, put a standard angle (45°, 30° or 60°) into the expression and work it out. Pick an angle at which nothing in the expression is undefined. When the options are expressions, put the same angle into each and keep the ones that match; if two survive, try a second angle.",
      formula: {
        label: "The Pythagorean identities",
        latex:
          "\\sin^2\\theta + \\cos^2\\theta = 1 \\\\ \\sec^2\\theta - \\tan^2\\theta = 1 \\\\ \\text{cosec}^2\\theta - \\cot^2\\theta = 1",
      },
      authoredExample: {
        prompt: "Simplify \\((1 - \\sin^2 A)(1 + \\tan^2 A)\\).",
        steps: [
          "\\(1 - \\sin^2 A = \\cos^2 A\\) and \\(1 + \\tan^2 A = \\sec^2 A\\).",
          "\\(\\cos^2 A \\times \\sec^2 A = 1\\).",
          "Check with \\(A = 60^\\circ\\): \\(\\left(1 - \\frac{3}{4}\\right)(1 + 3) = \\frac{1}{4} \\times 4 = 1\\).",
        ],
        answer: "\\(1\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\frac{1}{1 + \\cot^2\\theta} + \\frac{1}{1 + \\tan^2\\theta}\\).",
        steps: [
          "\\(\\frac{1}{\\text{cosec}^2\\theta} + \\frac{1}{\\sec^2\\theta} = \\sin^2\\theta + \\cos^2\\theta\\).",
          "\\(= 1\\).",
        ],
        answer: "\\(1\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\cot^2 A - \\text{cosec}^2 A\\).", answer: "\\(-1\\)" },
        { prompt: "If \\(\\tan A = 3\\), find \\(\\sec^2 A\\).", answer: "\\(1 + 9 = 10\\)" },
        { prompt: "Simplify \\((\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta)\\).", answer: "\\(\\sec^2\\theta - \\tan^2\\theta = 1\\)" },
        { prompt: "Simplify \\(\\frac{\\cos^2 A}{1 - \\sin A}\\).", answer: "\\(\\frac{(1 - \\sin A)(1 + \\sin A)}{1 - \\sin A} = 1 + \\sin A\\)" },
      ],
      pyqExampleId: "702c9b82-36f9-4020-9f4b-50300eae1cb5",
      traps: [
        {
          title: "Getting the sign of a partner identity backwards",
          body:
            "\\(\\sec^2\\theta - \\tan^2\\theta = 1\\), so \\(\\tan^2\\theta - \\sec^2\\theta = -1\\). In the same way \\(\\cot^2\\theta - \\text{cosec}^2\\theta = -1\\). The sec and cosec squares are always the bigger ones.",
        },
        {
          title: "Testing at an angle that breaks the expression",
          body:
            "\\(\\tan 90^\\circ\\) and \\(\\cot 0^\\circ\\) are not defined, so 0° and 90° are poor test angles when tan, cot, sec or cosec appear. 45° is safe for all six ratios. One angle can also make two different options agree, so test a second angle before choosing between them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutgid-rewrite",
      name: "Write it in sin and cos, then simplify",
      intuition:
        "When no identity jumps out, change every tan, cot, sec and cosec into sin and cos. The fractions then combine over one denominator, and sin² + cos² usually appears on top and becomes 1.",
      definition:
        "1. Replace \\(\\tan\\theta\\) by \\(\\frac{\\sin\\theta}{\\cos\\theta}\\), \\(\\cot\\theta\\) by \\(\\frac{\\cos\\theta}{\\sin\\theta}\\), \\(\\sec\\theta\\) by \\(\\frac{1}{\\cos\\theta}\\) and \\(\\text{cosec}\\,\\theta\\) by \\(\\frac{1}{\\sin\\theta}\\).\n" +
        "2. Combine over a common denominator.\n" +
        "3. Look for \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) or a difference of squares, and cancel.\n\n" +
        "**Three results worth knowing by heart:**\n" +
        "- \\(\\tan\\theta + \\cot\\theta = \\frac{1}{\\sin\\theta\\cos\\theta}\\).\n" +
        "- \\(2\\sin\\theta\\cos\\theta = \\sin 2\\theta\\).\n" +
        "- \\(\\cos^2\\theta - \\sin^2\\theta = \\cos 2\\theta\\).\n\n" +
        "**When letters stand for expressions** (the question calls one expression in sin and cos p and another q): bring the asked expression down to sin and cos first, then see which sum, product or square of the letters it is. Confirm with \\(x = 0^\\circ\\) or \\(45^\\circ\\).",
      formula: {
        label: "Rewriting results",
        latex:
          "\\tan\\theta + \\cot\\theta = \\frac{1}{\\sin\\theta\\cos\\theta} \\\\ \\sin 2\\theta = 2\\sin\\theta\\cos\\theta \\qquad \\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta",
      },
      authoredExample: {
        prompt: "Simplify \\(\\sec\\theta - \\tan\\theta\\sin\\theta\\).",
        steps: [
          "\\(\\frac{1}{\\cos\\theta} - \\frac{\\sin\\theta}{\\cos\\theta} \\times \\sin\\theta = \\frac{1 - \\sin^2\\theta}{\\cos\\theta}\\).",
          "\\(= \\frac{\\cos^2\\theta}{\\cos\\theta} = \\cos\\theta\\).",
          "Check with \\(\\theta = 60^\\circ\\): \\(2 - \\sqrt{3} \\times \\frac{\\sqrt{3}}{2} = 2 - \\frac{3}{2} = \\frac{1}{2} = \\cos 60^\\circ\\).",
        ],
        answer: "\\(\\cos\\theta\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\frac{\\text{cosec}\\,\\theta}{\\cot\\theta + \\tan\\theta}\\).",
        steps: [
          "\\(\\cot\\theta + \\tan\\theta = \\frac{1}{\\sin\\theta\\cos\\theta}\\).",
          "\\(\\frac{1}{\\sin\\theta} \\times \\sin\\theta\\cos\\theta = \\cos\\theta\\).",
        ],
        answer: "\\(\\cos\\theta\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\sin\\theta\\sec\\theta\\).", answer: "\\(\\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta\\)" },
        { prompt: "Simplify \\(\\text{cosec}\\,\\theta - \\cot\\theta\\cos\\theta\\).", answer: "\\(\\frac{1 - \\cos^2\\theta}{\\sin\\theta} = \\sin\\theta\\)" },
        { prompt: "If \\(\\sin\\theta\\cos\\theta = \\frac{1}{3}\\), find \\(\\tan\\theta + \\cot\\theta\\).", answer: "\\(\\frac{1}{\\sin\\theta\\cos\\theta} = 3\\)" },
        { prompt: "Find \\(2\\sin 15^\\circ\\cos 15^\\circ\\).", answer: "\\(\\sin 30^\\circ = \\frac{1}{2}\\)" },
      ],
      pyqExampleId: "c974edf5-5d6b-4b2a-8433-3aa325d57231",
      traps: [
        {
          title: "Cancelling across a plus sign",
          body:
            "In \\(\\frac{\\sin^2\\theta + \\cos\\theta}{\\sin\\theta}\\) you cannot strike one \\(\\sin\\theta\\) from the top and bottom, because the top is a sum. Cancel only a factor of the whole top.",
        },
        {
          title: "Reading sin 2θ as twice sin θ",
          body:
            "\\(\\sin 2\\theta = 2\\sin\\theta\\cos\\theta\\), not \\(2\\sin\\theta\\). At \\(\\theta = 30^\\circ\\): \\(\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}\\), but \\(2\\sin 30^\\circ = 1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrutgid-cofunction",
      name: "Complementary and allied angles",
      intuition:
        "The two acute angles of a right triangle add up to 90°, and the side opposite one of them is next to the other. So the sine of one angle is the cosine of the other, and the same swap works for every ratio.",
      definition:
        "- **Co-function rule:** \\(\\sin(90^\\circ - \\theta) = \\cos\\theta\\), \\(\\cos(90^\\circ - \\theta) = \\sin\\theta\\), \\(\\tan(90^\\circ - \\theta) = \\cot\\theta\\), and sec and cosec swap the same way.\n" +
        "- **Two angles that add to 90°:** if \\(\\sin P = \\cos Q\\), \\(\\tan P = \\cot Q\\) or \\(\\sec P = \\text{cosec}\\,Q\\), with both angles acute, then \\(P + Q = 90^\\circ\\). For example \\(\\sin 4A = \\cos 5A\\) gives \\(9A = 90^\\circ\\), so \\(A = 10^\\circ\\).\n" +
        "- **Pairs inside a sum:** \\(\\cos 70^\\circ = \\sin 20^\\circ\\), so \\(\\cos^2 70^\\circ - \\sin^2 20^\\circ = 0\\); and \\(\\tan 25^\\circ \\tan 65^\\circ = \\tan 25^\\circ \\cot 25^\\circ = 1\\).\n" +
        "- **Allied angles** (\\(90^\\circ \\pm \\theta\\), \\(180^\\circ \\pm \\theta\\), \\(270^\\circ \\pm \\theta\\), \\(360^\\circ - \\theta\\)): with 90° or 270° the ratio turns into its co-ratio; with 180° or 360° it stays the same. The sign is the sign of the ORIGINAL ratio in the quadrant where the angle lands: all ratios are positive in the first, only sin and cosec in the second, only tan and cot in the third, only cos and sec in the fourth.\n" +
        "- **Check:** put \\(\\theta = 30^\\circ\\) into an allied-angle answer before trusting the sign.",
      formula: {
        label: "Complementary and allied angle rules",
        latex:
          "\\sin(90^\\circ - \\theta) = \\cos\\theta \\quad \\tan(90^\\circ - \\theta) = \\cot\\theta \\quad \\sec(90^\\circ - \\theta) = \\text{cosec}\\,\\theta \\\\ \\sin P = \\cos Q \\;\\Rightarrow\\; P + Q = 90^\\circ \\\\ \\sin(180^\\circ - \\theta) = \\sin\\theta \\quad \\cos(180^\\circ + \\theta) = -\\cos\\theta \\quad \\tan(90^\\circ + \\theta) = -\\cot\\theta",
      },
      authoredExample: {
        prompt: "If \\(\\tan 2A = \\cot(A + 30^\\circ)\\), with both angles acute, find A and then \\(\\cos 3A\\).",
        steps: [
          "A tan equal to a cot means the two angles add to 90°: \\(2A + A + 30^\\circ = 90^\\circ\\).",
          "\\(3A = 60^\\circ\\), so \\(A = 20^\\circ\\).",
          "\\(\\cos 3A = \\cos 60^\\circ = \\frac{1}{2}\\).",
          "Check: \\(\\tan 40^\\circ = \\cot 50^\\circ\\), and 40° + 50° = 90°.",
        ],
        answer: "\\(A = 20^\\circ\\), \\(\\cos 3A = \\frac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\frac{\\sec 41^\\circ}{\\text{cosec}\\,49^\\circ} + \\cos^2 60^\\circ\\).",
        steps: [
          "\\(\\text{cosec}\\,49^\\circ = \\sec 41^\\circ\\), so the fraction is 1.",
          "\\(\\cos^2 60^\\circ = \\frac{1}{4}\\). Total \\(= \\frac{5}{4}\\).",
        ],
        answer: "\\(\\frac{5}{4}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\sin^2 35^\\circ + \\sin^2 55^\\circ\\).", answer: "\\(\\sin 55^\\circ = \\cos 35^\\circ\\), so the sum is \\(\\sin^2 35^\\circ + \\cos^2 35^\\circ = 1\\)" },
        { prompt: "If \\(\\cos 2A = \\sin 3A\\) and both angles are acute, find A.", answer: "\\(5A = 90^\\circ\\), so \\(A = 18^\\circ\\)" },
        { prompt: "Simplify \\(\\sin(180^\\circ - A) + \\cos(90^\\circ + A)\\).", answer: "\\(\\sin A - \\sin A = 0\\)" },
        { prompt: "Find \\(\\tan 10^\\circ \\tan 80^\\circ \\tan 60^\\circ\\).", answer: "\\(\\tan 10^\\circ \\tan 80^\\circ = 1\\), so the value is \\(\\sqrt{3}\\)" },
      ],
      pyqExampleId: "84c72fde-5280-4247-beba-7282e1916ad4",
      traps: [
        {
          title: "Adding the angles when the ratio is the same",
          body:
            "Only a ratio and its co-ratio give \\(P + Q = 90^\\circ\\). If \\(\\sin P = \\sin Q\\) with both angles acute, then \\(P = Q\\), and nothing adds to 90°.",
        },
        {
          title: "Dropping the sign of an allied angle",
          body:
            "\\(\\cos(180^\\circ + A) = -\\cos A\\), because \\(180^\\circ + A\\) lies in the third quadrant, where cos is negative. Putting \\(A = 30^\\circ\\) confirms it: \\(\\cos 210^\\circ = -\\frac{\\sqrt{3}}{2}\\).",
        },
      ],
    },
  ],
};
