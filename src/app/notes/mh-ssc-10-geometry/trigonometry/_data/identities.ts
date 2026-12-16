import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_TR_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios and Identities",
  title: "Trigonometric Ratios and the Three Identities",
  oneLineDefinition:
    "Cosec, sec and cot are the reciprocals of sin, cos and tan; dividing the Pythagoras theorem by a side squared gives the three identities sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ and 1 + cot²θ = cosec²θ.",
  whyItMatters:
    "75 questions, thirty-seven of them from the board papers, and the board asked at least one every year from 2016 to 2020 and from 2022 to 2026. The board asked for tan θ when sec θ = 25/7 in 2019, 2020, 2024 and 2026, for cos θ when sin θ = 11/61 in 2022 and 2025, to prove cot θ + tan θ = cosec θ × sec θ in 2022 and 2023, and to verify the identities at 30° in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgtr-ratios",
      name: "The six ratios and the table of standard angles",
      intuition:
        "Sin, cos and tan compare two sides of a right angled triangle. Turn each one upside down and you get its partner: cosec, sec and cot. Learn the table for 0°, 30°, 45°, 60° and 90° once, and most one-mark items need only a look-up.",
      definition:
        "- In right angled \\(\\triangle ABC\\) with \\(\\angle B = 90^\\circ\\) and \\(\\angle C = \\theta\\): \\(\\sin\\theta = \\dfrac{AB}{AC}\\), \\(\\cos\\theta = \\dfrac{BC}{AC}\\), \\(\\tan\\theta = \\dfrac{AB}{BC}\\).\n" +
        "- **Reciprocals:** \\(\\operatorname{cosec}\\theta = \\dfrac{1}{\\sin\\theta}\\), \\(\\sec\\theta = \\dfrac{1}{\\cos\\theta}\\), \\(\\cot\\theta = \\dfrac{1}{\\tan\\theta}\\).\n" +
        "- So \\(\\sin\\theta \\times \\operatorname{cosec}\\theta = 1\\), \\(\\cos\\theta \\times \\sec\\theta = 1\\) and \\(\\tan\\theta \\times \\cot\\theta = 1\\).\n" +
        "- \\(\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}\\) and \\(\\cot\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}\\).\n" +
        "- **Table:** \\(\\sin\\) of \\(0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ\\) is \\(0, \\dfrac{1}{2}, \\dfrac{1}{\\sqrt{2}}, \\dfrac{\\sqrt{3}}{2}, 1\\); \\(\\cos\\) runs the same values backwards; \\(\\tan\\) is \\(0, \\dfrac{1}{\\sqrt{3}}, 1, \\sqrt{3}\\) and **not defined** at \\(90^\\circ\\).\n" +
        "- \\(\\operatorname{cosec} 0^\\circ\\), \\(\\sec 90^\\circ\\) and \\(\\cot 0^\\circ\\) are **not defined**; \\(\\cot 90^\\circ = 0\\).\n" +
        "- Given a value such as \\(\\tan\\theta = 1\\), read the angle from the table (\\(\\theta = 45^\\circ\\)) and then read every other ratio.\n" +
        "- In a right triangle with a \\(30^\\circ\\) angle, \\(\\sin 30^\\circ = \\dfrac{1}{2}\\) makes the side opposite \\(30^\\circ\\) half the hypotenuse, and \\(\\cos 30^\\circ\\) gives the side next to it.\n" +
        "- The 2016 and 2017 papers also asked about angles in standard position, negative angles such as \\(\\cos(-60^\\circ)\\) and quadrants. The present book does not teach these, so give them little time.",
      formula: {
        label: "Reciprocal ratios",
        latex: "\\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta}, \\qquad \\sec\\theta = \\frac{1}{\\cos\\theta}, \\qquad \\cot\\theta = \\frac{1}{\\tan\\theta}",
      },
      authoredExample: {
        prompt: "In right angled \\(\\triangle ABC\\), \\(\\angle B = 90^\\circ\\), \\(AB = 5\\), \\(BC = 12\\) and \\(AC = 13\\). Find all six trigonometric ratios of \\(\\angle C\\).",
        steps: [
          "For \\(\\angle C\\): the opposite side is \\(AB = 5\\), the adjacent side is \\(BC = 12\\), the hypotenuse is \\(AC = 13\\).",
          "\\(\\sin C = \\dfrac{5}{13}\\), \\(\\cos C = \\dfrac{12}{13}\\), \\(\\tan C = \\dfrac{5}{12}\\).",
          "Turn each upside down: \\(\\operatorname{cosec} C = \\dfrac{13}{5}\\), \\(\\sec C = \\dfrac{13}{12}\\), \\(\\cot C = \\dfrac{12}{5}\\).",
        ],
        answer: "sin C = 5/13, cos C = 12/13, tan C = 5/12, cosec C = 13/5, sec C = 13/12, cot C = 12/5",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(2\\sin 60^\\circ \\times \\cos 30^\\circ\\).",
        steps: [
          "\\(2 \\times \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{2 \\times 3}{4}\\).",
        ],
        answer: "3/2",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\sec 60^\\circ + \\cot 30^\\circ\\).", answer: "\\(2 + \\sqrt{3}\\)" },
        { prompt: "In right angled \\(\\triangle XYZ\\), \\(\\angle Y = 90^\\circ\\), \\(\\angle X = 30^\\circ\\) and \\(XZ = 20\\). Find \\(YZ\\) and \\(XY\\).", answer: "\\(YZ = 20\\sin 30^\\circ = 10\\), \\(XY = 20\\cos 30^\\circ = 10\\sqrt{3}\\)" },
        { prompt: "If \\(\\sin\\theta = \\dfrac{2}{5}\\), find \\(\\operatorname{cosec}\\theta\\).", answer: "\\(\\operatorname{cosec}\\theta = \\dfrac{5}{2}\\)" },
        { prompt: "Write the values of \\(\\tan 90^\\circ\\) and \\(\\cot 90^\\circ\\).", answer: "\\(\\tan 90^\\circ\\) is not defined; \\(\\cot 90^\\circ = 0\\)" },
      ],
      pyqExampleId: "0933373b-c18d-4ef2-9987-c7bb16ec513a",
      traps: [
        {
          title: "Pairing cosec with cos",
          body: "Cosec is the reciprocal of sin and sec is the reciprocal of cos. So \\(\\operatorname{cosec} 45^\\circ = \\sqrt{2}\\), while \\(\\dfrac{1}{\\sqrt{2}}\\) is \\(\\sin 45^\\circ\\) (Problem set 6 MCQ).",
        },
        {
          title: "Writing a value for tan 90°",
          body: "\\(\\tan 90^\\circ\\), \\(\\sec 90^\\circ\\), \\(\\operatorname{cosec} 0^\\circ\\) and \\(\\cot 0^\\circ\\) are not defined. Write 'not defined', never 0 or a number.",
        },
        {
          title: "Taking the side next to the angle as the opposite side",
          body: "Name the sides from the angle you are using. In a right triangle with \\(\\angle P = 30^\\circ\\) and hypotenuse \\(PR\\), the side opposite \\(P\\) is \\(PR\\sin 30^\\circ\\), and the side next to \\(P\\) is \\(PR\\cos 30^\\circ\\) (board 2019 and 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgtr-fundamental",
      name: "The three fundamental identities",
      intuition:
        "All three identities come from the Pythagoras theorem. Divide it by the hypotenuse squared and you get sin²θ + cos²θ = 1; divide that by sin²θ or by cos²θ and the other two appear.",
      definition:
        "**Proof** (right angled \\(\\triangle ABC\\), \\(\\angle B = 90^\\circ\\), \\(\\angle A = \\theta\\), so \\(\\sin\\theta = \\dfrac{BC}{AC}\\) and \\(\\cos\\theta = \\dfrac{AB}{AC}\\)):\n" +
        "- By Pythagoras theorem, \\(BC^2 + AB^2 = AC^2\\) ...(I)\n" +
        "- Divide both sides of (I) by \\(AC^2\\): \\(\\left(\\dfrac{BC}{AC}\\right)^2 + \\left(\\dfrac{AB}{AC}\\right)^2 = 1\\).\n" +
        "- \\(\\therefore \\sin^2\\theta + \\cos^2\\theta = 1\\) ...(II)\n" +
        "- Divide (II) by \\(\\sin^2\\theta\\): \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\) ...(III)\n" +
        "- Divide (II) by \\(\\cos^2\\theta\\): \\(1 + \\tan^2\\theta = \\sec^2\\theta\\) ...(IV)\n" +
        "- \\(\\sin^2\\theta\\) means \\((\\sin\\theta)^2\\).\n" +
        "- Rearranged forms: \\(1 - \\sin^2\\theta = \\cos^2\\theta\\), \\(\\sec^2\\theta - \\tan^2\\theta = 1\\), \\(\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1\\).\n" +
        "- **Verify at an angle:** put the table values into the left side and the right side separately, then write LHS = RHS.",
      formula: {
        label: "Fundamental identities",
        latex: "\\sin^2\\theta + \\cos^2\\theta = 1, \\qquad 1 + \\tan^2\\theta = \\sec^2\\theta, \\qquad 1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta",
      },
      authoredExample: {
        prompt: "Taking \\(\\theta = 60^\\circ\\), verify that \\(1 + \\tan^2\\theta = \\sec^2\\theta\\).",
        steps: [
          "\\(\\tan 60^\\circ = \\sqrt{3}\\) and \\(\\sec 60^\\circ = 2\\).",
          "LHS \\(= 1 + (\\sqrt{3})^2 = 1 + 3 = 4\\).",
          "RHS \\(= 2^2 = 4\\).",
          "\\(\\therefore\\) LHS = RHS.",
        ],
        answer: "Both sides equal 4, so the identity holds at 60°",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\sec^2\\theta - \\tan^2\\theta + \\sin^2\\theta + \\cos^2\\theta\\).",
        steps: [
          "\\(\\sec^2\\theta - \\tan^2\\theta = 1\\) and \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).",
          "\\(1 + 1 = 2\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Taking \\(\\theta = 90^\\circ\\), verify that \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).", answer: "\\(1^2 + 0^2 = 1\\): LHS = RHS" },
        { prompt: "Simplify \\(7\\sin^2\\theta + 7\\cos^2\\theta\\).", answer: "\\(7(\\sin^2\\theta + \\cos^2\\theta) = 7\\)" },
        { prompt: "If \\(\\operatorname{cosec}^2\\theta + \\cot^2\\theta = 7\\) and \\(\\theta\\) is acute, find \\(\\theta\\).", answer: "\\(1 + 2\\cot^2\\theta = 7\\), \\(\\cot\\theta = \\sqrt{3}\\), so \\(\\theta = 30^\\circ\\)" },
        { prompt: "Complete: \\(1 + \\cot^2\\theta = \\) ?", answer: "\\(\\operatorname{cosec}^2\\theta\\)" },
      ],
      pyqExampleId: "2d3fe33a-0005-443d-a803-44ef71a69c73",
      traps: [
        {
          title: "Tan paired with cosec",
          body: "\\(1 + \\tan^2\\theta = \\sec^2\\theta\\) and \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\). Tan goes with sec, cot goes with cosec (board 2019 MCQ).",
        },
        {
          title: "Verifying with one side only",
          body: "To verify an identity at \\(30^\\circ\\), work out the LHS and the RHS separately and then write LHS = RHS. Working one side alone shows nothing (board 2025).",
        },
        {
          title: "Dividing by the wrong square",
          body: "Dividing \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) by \\(\\cos^2\\theta\\) gives \\(\\tan^2\\theta + 1 = \\sec^2\\theta\\); dividing by \\(\\sin^2\\theta\\) gives the cot and cosec identity. In a proof, say which one you divided by.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgtr-one-ratio",
      name: "Finding the other ratios from one ratio",
      intuition:
        "One ratio fixes the shape of the right triangle. The identity that links the given ratio to the wanted one gives it in two lines, and the reciprocals give the rest.",
      definition:
        "- **sin and cos:** \\(\\sin^2\\theta + \\cos^2\\theta = 1\\).\n" +
        "- **tan and sec:** \\(1 + \\tan^2\\theta = \\sec^2\\theta\\).\n" +
        "- **cot and cosec:** \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\).\n" +
        "- Square the given value, add or subtract 1, then take the square root. For an acute angle every ratio is positive.\n" +
        "- Then use reciprocals and \\(\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}\\) for the others.\n" +
        "- **Second method (book):** \\(\\sin\\theta = \\dfrac{20}{29}\\) means the opposite side is \\(20k\\) and the hypotenuse \\(29k\\); Pythagoras gives the third side \\(21k\\), and every ratio is read from the triangle.\n" +
        "- An equation such as \\(5\\sin\\theta - 12\\cos\\theta = 0\\) first gives \\(\\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{12}{5}\\), that is \\(\\tan\\theta = \\dfrac{12}{5}\\).",
      formula: {
        label: "From one ratio to its partner",
        latex: "\\cos\\theta = \\sqrt{1 - \\sin^2\\theta}, \\qquad \\tan\\theta = \\sqrt{\\sec^2\\theta - 1}, \\qquad \\operatorname{cosec}\\theta = \\sqrt{1 + \\cot^2\\theta}",
      },
      authoredExample: {
        prompt: "If \\(\\sin\\theta = \\dfrac{8}{17}\\), find \\(\\cos\\theta\\) and \\(\\tan\\theta\\).",
        steps: [
          "\\(\\sin^2\\theta + \\cos^2\\theta = 1\\)",
          "\\(\\therefore \\cos^2\\theta = 1 - \\dfrac{64}{289} = \\dfrac{225}{289}\\)",
          "\\(\\therefore \\cos\\theta = \\dfrac{15}{17}\\)",
          "\\(\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{8/17}{15/17} = \\dfrac{8}{15}\\)",
        ],
        answer: "cos θ = 15/17, tan θ = 8/15",
      },
      selfCheckExample: {
        prompt: "If \\(\\cot\\theta = \\dfrac{4}{3}\\), find \\(\\operatorname{cosec}\\theta\\) and \\(\\sin\\theta\\).",
        steps: [
          "\\(\\operatorname{cosec}^2\\theta = 1 + \\dfrac{16}{9} = \\dfrac{25}{9}\\), so \\(\\operatorname{cosec}\\theta = \\dfrac{5}{3}\\).",
          "\\(\\sin\\theta = \\dfrac{1}{\\operatorname{cosec}\\theta} = \\dfrac{3}{5}\\).",
        ],
        answer: "cosec θ = 5/3, sin θ = 3/5",
      },
      practiceSet: [
        { prompt: "If \\(\\cos\\theta = \\dfrac{9}{41}\\), find \\(\\sin\\theta\\).", answer: "\\(\\sin^2\\theta = 1 - \\dfrac{81}{1681} = \\dfrac{1600}{1681}\\), so \\(\\sin\\theta = \\dfrac{40}{41}\\)" },
        { prompt: "If \\(8\\sin\\theta - 15\\cos\\theta = 0\\), find \\(\\tan\\theta\\) and \\(\\sec\\theta\\).", answer: "\\(\\tan\\theta = \\dfrac{15}{8}\\); \\(\\sec^2\\theta = \\dfrac{289}{64}\\), so \\(\\sec\\theta = \\dfrac{17}{8}\\)" },
        { prompt: "If \\(\\tan\\theta = \\dfrac{5}{12}\\), find \\(\\sec\\theta\\) and \\(\\cos\\theta\\).", answer: "\\(\\sec\\theta = \\dfrac{13}{12}\\), \\(\\cos\\theta = \\dfrac{12}{13}\\)" },
        { prompt: "If \\(\\sec\\theta = 2\\), find the other five ratios.", answer: "\\(\\cos\\theta = \\dfrac{1}{2}\\), \\(\\sin\\theta = \\dfrac{\\sqrt{3}}{2}\\), \\(\\tan\\theta = \\sqrt{3}\\), \\(\\operatorname{cosec}\\theta = \\dfrac{2}{\\sqrt{3}}\\), \\(\\cot\\theta = \\dfrac{1}{\\sqrt{3}}\\)" },
      ],
      pyqExampleId: "720f4137-800e-4d5f-8112-996bc31d85c1",
      traps: [
        {
          title: "Stopping at the square",
          body: "The question asks for \\(\\tan\\theta\\), not \\(\\tan^2\\theta\\). Take the square root as the last step of the activity.",
        },
        {
          title: "Using an identity that does not hold the given ratio",
          body: "Given \\(\\sec\\theta\\), use \\(1 + \\tan^2\\theta = \\sec^2\\theta\\) for \\(\\tan\\theta\\); given \\(\\sin\\theta\\), use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) for \\(\\cos\\theta\\).",
        },
        {
          title: "Turning the fraction the wrong way",
          body: "\\(5\\sin\\theta = 12\\cos\\theta\\) gives \\(\\tan\\theta = \\dfrac{12}{5}\\), not \\(\\dfrac{5}{12}\\): divide both sides by \\(5\\cos\\theta\\) and check which side the 12 lands on.",
        },
        {
          title: "Subtracting in the wrong order",
          body: "\\(\\cos^2\\theta = 1 - \\sin^2\\theta\\). Writing \\(\\sin^2\\theta - 1\\) gives a negative number, and no real ratio has a negative square.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgtr-prove",
      name: "Proving identities and eliminating θ",
      intuition:
        "Start from the harder side and keep simplifying until it becomes the other side. When nothing else works, write everything in sin and cos. To eliminate θ, get two ratios in terms of x and y and put them into the identity that links them.",
      definition:
        "- Start from the more complicated side and write one chain: LHS \\(= \\dots = \\) RHS.\n" +
        "- Change tan, cot, sec and cosec into sin and cos when no identity fits directly.\n" +
        "- Replace \\(1 - \\sin^2\\theta\\) by \\(\\cos^2\\theta\\), \\(\\sec^2\\theta - 1\\) by \\(\\tan^2\\theta\\), \\(1 + \\cot^2\\theta\\) by \\(\\operatorname{cosec}^2\\theta\\).\n" +
        "- **A square root** such as \\(\\sqrt{\\dfrac{1 - \\sin\\theta}{1 + \\sin\\theta}}\\): multiply the top and bottom by \\(1 - \\sin\\theta\\), so the bottom becomes \\(1 - \\sin^2\\theta = \\cos^2\\theta\\).\n" +
        "- **Factorise:** \\(a^2 - b^2 = (a + b)(a - b)\\) and \\(a^3 - b^3 = (a - b)(a^2 + ab + b^2)\\).\n" +
        "- **Eliminate \\(\\theta\\):** add or subtract the equations to get, say, \\(\\cot\\theta\\) and \\(\\operatorname{cosec}\\theta\\) in terms of \\(x\\) and \\(y\\), then use \\(\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1\\). For \\(x = r\\cos\\theta\\), \\(y = r\\sin\\theta\\), square and add.",
      formula: {
        label: "Identities used to eliminate θ",
        latex: "\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1, \\qquad \\sec^2\\theta - \\tan^2\\theta = 1",
      },
      authoredExample: {
        prompt: "Prove that \\((1 - \\cos^2\\theta)(1 + \\cot^2\\theta) = 1\\).",
        steps: [
          "LHS \\(= (1 - \\cos^2\\theta)(1 + \\cot^2\\theta)\\)",
          "\\(= \\sin^2\\theta \\times \\operatorname{cosec}^2\\theta\\) ..... since \\(1 - \\cos^2\\theta = \\sin^2\\theta\\) and \\(1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta\\)",
          "\\(= (\\sin\\theta \\times \\operatorname{cosec}\\theta)^2 = 1^2 = 1 = \\) RHS",
        ],
        answer: "LHS = RHS, so the identity is proved",
      },
      selfCheckExample: {
        prompt: "Eliminate \\(\\theta\\) if \\(x = 3\\sec\\theta\\) and \\(y = 3\\tan\\theta\\).",
        steps: [
          "\\(\\sec\\theta = \\dfrac{x}{3}\\) and \\(\\tan\\theta = \\dfrac{y}{3}\\).",
          "\\(\\sec^2\\theta - \\tan^2\\theta = 1\\), so \\(\\dfrac{x^2}{9} - \\dfrac{y^2}{9} = 1\\).",
        ],
        answer: "x² − y² = 9",
      },
      practiceSet: [
        { prompt: "Prove that \\((1 - \\sin^2\\theta)\\sec^2\\theta = 1\\).", answer: "\\(\\cos^2\\theta \\times \\dfrac{1}{\\cos^2\\theta} = 1\\)" },
        { prompt: "Prove that \\(\\dfrac{\\cos\\theta}{1 + \\sin\\theta} = \\dfrac{1 - \\sin\\theta}{\\cos\\theta}\\).", answer: "Multiply the top and bottom of the LHS by \\(1 - \\sin\\theta\\): \\(\\dfrac{\\cos\\theta(1 - \\sin\\theta)}{\\cos^2\\theta} = \\dfrac{1 - \\sin\\theta}{\\cos\\theta}\\)" },
        { prompt: "Prove that \\(\\cot^2\\theta - \\cos^2\\theta = \\cot^2\\theta\\cos^2\\theta\\).", answer: "RHS \\(= \\cos^2\\theta(\\operatorname{cosec}^2\\theta - 1) = \\cot^2\\theta - \\cos^2\\theta\\)" },
        { prompt: "Eliminate \\(\\theta\\) if \\(x = 4\\operatorname{cosec}\\theta\\) and \\(y = 4\\cot\\theta\\).", answer: "\\(x^2 - y^2 = 16\\)" },
      ],
      pyqExampleId: "13b34fd5-bad9-426b-9450-1add581b3ae7",
      traps: [
        {
          title: "Cancelling a term instead of a factor",
          body: "In \\(\\dfrac{\\tan^3\\theta - 1}{\\tan\\theta - 1}\\) nothing cancels until the top is factorised as \\((\\tan\\theta - 1)(\\tan^2\\theta + \\tan\\theta + 1)\\) (Problem set 6).",
        },
        {
          title: "Starting from what is to be proved",
          body: "Do not begin with 'LHS = RHS' and work on both together. Start from one side and end with '= RHS'; in an activity, fill each box from the line above it.",
        },
        {
          title: "Pairing the wrong ratios when eliminating",
          body: "If you find \\(\\operatorname{cosec}\\theta\\) and \\(\\cot\\theta\\) in terms of \\(x\\) and \\(y\\), use \\(\\operatorname{cosec}^2\\theta - \\cot^2\\theta = 1\\), not \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) (board 2017).",
        },
        {
          title: "Dropping the square root's square",
          body: "\\(\\sqrt{\\dfrac{(1 - \\sin\\theta)^2}{\\cos^2\\theta}} = \\dfrac{1 - \\sin\\theta}{\\cos\\theta}\\): the root and the square cancel together, so write that step before splitting into \\(\\sec\\theta - \\tan\\theta\\).",
        },
      ],
    },
  ],
};
