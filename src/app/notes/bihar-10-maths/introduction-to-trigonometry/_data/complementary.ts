import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_IT_COMPLEMENTARY_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Complementary Angles",
  title: "Ratios of Complementary Angles",
  oneLineDefinition:
    "When two angles add up to 90°, the sin of one is the cos of the other, and the same swap links tan with cot and sec with cosec.",
  whyItMatters:
    "15 questions, and every Bihar paper from 2024 to 2026 set some: six in 2024, seven in 2025 and two in 2026. Ten are Section A MCQs (cancel a pair such as tan 10° and tan 80°, or find θ from sin(20° + θ) = cos 30°). Five are Section B short answers: evaluate an expression (2024, 2026), prove a product of tans (two in 2025) and find A from sin 3A = cos(A − 26°) (2025). The present NCERT book has dropped this section, but the Bihar paper has not.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmit-co-ratio",
      name: "The co-ratio rule and finding an angle",
      intuition:
        "In right triangle ABC with the right angle at B, angles A and C add up to 90°. The side opposite A is the side next to C. So whatever counts as sin for A counts as cos for C. That one fact gives all six swaps.",
      definition:
        "- Two angles are **complementary** when their sum is \\(90^\\circ\\). The complement of A is \\(90^\\circ - A\\).\n" +
        "- \\(\\sin(90^\\circ - A) = \\cos A\\), \\(\\cos(90^\\circ - A) = \\sin A\\).\n" +
        "- \\(\\tan(90^\\circ - A) = \\cot A\\), \\(\\cot(90^\\circ - A) = \\tan A\\).\n" +
        "- \\(\\sec(90^\\circ - A) = \\operatorname{cosec} A\\), \\(\\operatorname{cosec}(90^\\circ - A) = \\sec A\\).\n" +
        "- **To find an angle:** if a ratio of one angle equals the co-ratio of another, and both are acute, the two angles add up to \\(90^\\circ\\). Write that sum and solve.\n" +
        "- In any triangle ABC with \\(\\angle C = 90^\\circ\\), \\(A + B = 90^\\circ\\).\n" +
        "- The rationalised NCERT book (2023 onwards) no longer has this section. Bihar papers asked it in all three years from 2024 to 2026, so learn it.",
      formula: {
        label: "A ratio of (90° − A) is the co-ratio of A",
        latex: "\\sin(90^\\circ - A) = \\cos A, \\quad \\tan(90^\\circ - A) = \\cot A, \\quad \\sec(90^\\circ - A) = \\operatorname{cosec} A",
      },
      authoredExample: {
        prompt: "If \\(\\sec 2A = \\operatorname{cosec}(A - 24^\\circ)\\), where \\(2A\\) is an acute angle, find \\(A\\).",
        steps: [
          "\\(\\sec 2A = \\operatorname{cosec}(90^\\circ - 2A)\\).",
          "So \\(\\operatorname{cosec}(90^\\circ - 2A) = \\operatorname{cosec}(A - 24^\\circ)\\), which gives \\(90^\\circ - 2A = A - 24^\\circ\\).",
          "\\(3A = 114^\\circ\\), so \\(A = 38^\\circ\\).",
          "Check: \\(2A = 76^\\circ\\) is acute, and \\(76^\\circ + 14^\\circ = 90^\\circ\\).",
        ],
        answer: "\\(A = 38^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\cos(40^\\circ + \\theta) = \\sin 35^\\circ\\), find θ.",
        steps: [
          "\\(\\sin 35^\\circ = \\cos(90^\\circ - 35^\\circ) = \\cos 55^\\circ\\).",
          "So \\(40^\\circ + \\theta = 55^\\circ\\) and \\(\\theta = 15^\\circ\\).",
        ],
        answer: "\\(\\theta = 15^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Write \\(\\cot 57^\\circ\\) as a ratio of an angle less than \\(45^\\circ\\).", answer: "\\(\\cot 57^\\circ = \\tan(90^\\circ - 57^\\circ) = \\tan 33^\\circ\\)" },
        { prompt: "In \\(\\triangle PQR\\), \\(\\angle R = 90^\\circ\\). Find \\(\\cos(P + Q)\\).", answer: "\\(P + Q = 90^\\circ\\), so \\(\\cos(P + Q) = \\cos 90^\\circ = 0\\)" },
        { prompt: "If \\(\\tan 4\\theta = \\cot 2\\theta\\) and \\(4\\theta\\) is acute, find θ.", answer: "\\(4\\theta + 2\\theta = 90^\\circ\\), so \\(\\theta = 15^\\circ\\)" },
      ],
      pyqExampleId: "f6284fd2-e980-4491-a26f-6ef5d5464f67",
      traps: [
        {
          title: "Setting the two angles equal",
          body: "When sin X = cos Y, the rule is X + Y = 90°, not X = Y. Setting them equal solves a different equation and gives a wrong angle.",
        },
        {
          title: "Pairing sec with sin",
          body: "The swap keeps the pairs: sin with cos, tan with cot, sec with cosec. sec(90° − A) is cosec A, never sin A or cos A.",
        },
        {
          title: "Not checking the angle is acute",
          body: "The rule needs acute angles. After you solve, put the answer back: if 2A or 3A comes out at 90° or more, the working has gone wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmit-co-cancel",
      name: "Cancelling complementary pairs in an expression",
      intuition:
        "Look for two angles that add up to 90°. Turn the ratio of one of them into the co-ratio of the other, and the pair cancels to 1 or to 0. Whatever angle is left over is usually 30°, 45° or 60°, which the table settles.",
      definition:
        "- **Step 1:** scan the angles and pair those whose sum is \\(90^\\circ\\): \\(18^\\circ\\) with \\(72^\\circ\\), \\(34^\\circ\\) with \\(56^\\circ\\).\n" +
        "- **Step 2:** rewrite one angle of each pair as \\(90^\\circ\\) minus the other, and apply the co-ratio rule. Write this line for each pair.\n" +
        "- **Step 3:** a ratio over its own co-ratio of the partner angle is 1: \\(\\dfrac{\\sin 18^\\circ}{\\cos 72^\\circ} = 1\\). A ratio times its reciprocal is 1: \\(\\tan A \\cot A = 1\\).\n" +
        "- **Step 4:** the same term subtracted from itself gives 0. A leftover standard angle takes its table value.\n" +
        "- If \\(\\sin^2\\) and \\(\\cos^2\\) of one angle appear, or \\(\\sec^2\\) and \\(\\tan^2\\), finish with an identity.",
      formula: {
        label: "Pairs that cancel",
        latex: "\\tan A \\cdot \\tan(90^\\circ - A) = 1, \\quad \\frac{\\sin A}{\\cos(90^\\circ - A)} = 1, \\quad \\operatorname{cosec} A \\cdot \\cos(90^\\circ - A) = 1",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\dfrac{\\tan 34^\\circ}{\\cot 56^\\circ} + \\sin 18^\\circ \\sec 72^\\circ - \\operatorname{cosec}^2 30^\\circ\\).",
        steps: [
          "\\(\\cot 56^\\circ = \\cot(90^\\circ - 34^\\circ) = \\tan 34^\\circ\\), so the first term is 1.",
          "\\(\\sec 72^\\circ = \\dfrac{1}{\\cos 72^\\circ}\\) and \\(\\cos 72^\\circ = \\cos(90^\\circ - 18^\\circ) = \\sin 18^\\circ\\), so \\(\\sin 18^\\circ \\sec 72^\\circ = 1\\).",
          "\\(\\operatorname{cosec} 30^\\circ = 2\\), so \\(\\operatorname{cosec}^2 30^\\circ = 4\\).",
          "Value \\(= 1 + 1 - 4 = -2\\).",
        ],
        answer: "\\(-2\\)",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\cot 12^\\circ \\cot 38^\\circ \\cot 60^\\circ \\cot 52^\\circ \\cot 78^\\circ = \\dfrac{1}{\\sqrt{3}}\\).",
        steps: [
          "\\(\\cot 78^\\circ = \\cot(90^\\circ - 12^\\circ) = \\tan 12^\\circ\\), so \\(\\cot 12^\\circ \\cot 78^\\circ = 1\\).",
          "\\(\\cot 52^\\circ = \\cot(90^\\circ - 38^\\circ) = \\tan 38^\\circ\\), so \\(\\cot 38^\\circ \\cot 52^\\circ = 1\\).",
          "Left side \\(= 1 \\times 1 \\times \\cot 60^\\circ = \\dfrac{1}{\\sqrt{3}}\\) = right side.",
        ],
        answer: "Hence proved",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\dfrac{\\cos 74^\\circ}{\\sin 16^\\circ}\\).", answer: "\\(\\cos 74^\\circ = \\sin 16^\\circ\\), so the value is 1" },
        { prompt: "Evaluate \\(\\operatorname{cosec} 31^\\circ - \\sec 59^\\circ\\).", answer: "\\(\\sec 59^\\circ = \\operatorname{cosec} 31^\\circ\\), so the value is 0" },
        { prompt: "Evaluate \\(\\sin 33^\\circ \\cos 57^\\circ + \\cos 33^\\circ \\sin 57^\\circ\\).", answer: "\\(\\cos 57^\\circ = \\sin 33^\\circ\\) and \\(\\sin 57^\\circ = \\cos 33^\\circ\\), so the value is \\(\\sin^2 33^\\circ + \\cos^2 33^\\circ = 1\\)" },
      ],
      pyqExampleId: "f8dc12eb-4706-4aab-8223-50dfadd27f1b",
      traps: [
        {
          title: "Pairing angles that do not add to 90°",
          body: "Only angles adding to 90° swap like this. 25° and 75° add to 100°, so tan 25° tan 75° does not cancel to 1. Add the two angles before you swap.",
        },
        {
          title: "Calling a minus pair 1",
          body: "cos 20° cos 70° − sin 20° sin 70° becomes sin 70° cos 70° − sin 70° cos 70°, which is 0. With a plus sign in the middle the answer changes, so read the sign before you choose.",
        },
        {
          title: "Cancelling the leftover angle too",
          body: "In a product of five tans where four pair off, the fifth (often 30° or 60°) stays. Put in its table value; the answer is not simply 1.",
        },
        {
          title: "Skipping the swap line",
          body: "In a Section B answer, write each change such as cos 74° = cos(90° − 16°) = sin 16° on its own line. A bare final number shows no method.",
        },
      ],
    },
  ],
};
