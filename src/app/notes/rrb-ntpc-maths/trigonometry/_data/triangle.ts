import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_TG_TRIANGLE_NOTE: SubtopicNote = {
  subtopicName: "Ratios in a Right Triangle",
  title: "Ratios in a Right Triangle",
  oneLineDefinition:
    "Each trigonometric ratio is one side of a right triangle divided by another, so one known ratio or one known angle gives every side you need.",
  whyItMatters:
    "Eight questions in the bank, seven EASY and one MODERATE, each from a different shift. Half of them hand you one ratio and ask for a mix of the others; the rest give an angle of 30°, 45° or 60° and ask for a side or a value. Both kinds take under a minute once the triangle is drawn.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbtgtr-ratios",
      name: "From one ratio to all six",
      intuition:
        "A ratio such as sin A = 5/13 is a tiny sketch of a triangle: the side facing A is 5 and the longest side is 13. Fill in the missing side with Pythagoras and you can read off any other ratio. The actual size of the triangle never matters, because every ratio divides one side by another.",
      definition:
        "- Name the sides from the angle you are asked about: **opposite** faces it, **adjacent** touches it, the **hypotenuse** faces the right angle and is the longest side.\n" +
        "- \\(\\sin = \\frac{\\text{opp}}{\\text{hyp}}\\), \\(\\cos = \\frac{\\text{adj}}{\\text{hyp}}\\), \\(\\tan = \\frac{\\text{opp}}{\\text{adj}}\\), and the other three are their upside-down forms: \\(\\operatorname{cosec} = \\frac{1}{\\sin}\\), \\(\\sec = \\frac{1}{\\cos}\\), \\(\\cot = \\frac{1}{\\tan}\\).\n" +
        "- **Method:** write the given ratio as two sides, find the third side with Pythagoras, then read the ratios the question wants.\n" +
        "- **Speed move 1:** know the common triples by heart: 3, 4, 5 · 5, 12, 13 · 8, 15, 17 · 7, 24, 25 · 20, 21, 29. If the given ratio uses two numbers of a triple, the third side is the third number, with no working.\n" +
        "- **Speed move 2:** cancel before you substitute. \\(\\sin A \\cot A = \\cos A\\) and \\(\\cot A \\sec A = \\operatorname{cosec} A\\), so a product of ratios often needs only one value.\n" +
        "- **When it breaks:** the triangle gives the values for an acute angle only. RRB stems usually say A is acute; if an angle could be larger than 90°, a sign may change. When the numbers are not a triple, the third side is a square root: keep it as a root and simplify at the end.",
      formula: {
        label: "The six ratios",
        latex:
          "\\sin A = \\frac{\\text{opp}}{\\text{hyp}} \\quad \\cos A = \\frac{\\text{adj}}{\\text{hyp}} \\quad \\tan A = \\frac{\\text{opp}}{\\text{adj}} \\qquad \\operatorname{cosec} A = \\frac{1}{\\sin A} \\quad \\sec A = \\frac{1}{\\cos A} \\quad \\cot A = \\frac{1}{\\tan A}",
      },
      authoredExample: {
        prompt:
          "If \\(\\sec A = \\frac{13}{12}\\) and A is an acute angle, find the value of \\(5\\cot A + 13\\sin A\\).",
        steps: [
          "\\(\\sec A = \\frac{13}{12}\\) means \\(\\cos A = \\frac{12}{13}\\): adjacent 12, hypotenuse 13.",
          "12 and 13 belong to the triple 5, 12, 13, so the opposite side is 5. Long way: \\(\\sqrt{169 - 144} = \\sqrt{25} = 5\\).",
          "\\(\\cot A = \\frac{12}{5}\\) and \\(\\sin A = \\frac{5}{13}\\).",
          "\\(5 \\times \\frac{12}{5} + 13 \\times \\frac{5}{13} = 12 + 5 = 17\\).",
        ],
        answer: "17",
      },
      selfCheckExample: {
        prompt:
          "In a right-angled triangle, the side opposite angle θ is 8 cm and the hypotenuse is 17 cm. Find \\(\\cos\\theta\\).",
        steps: [
          "8 and 17 belong to the triple 8, 15, 17, so the adjacent side is 15 cm.",
          "\\(\\cos\\theta = \\frac{15}{17}\\).",
        ],
        answer: "\\(\\frac{15}{17}\\)",
      },
      practiceSet: [
        { prompt: "If \\(\\tan A = \\frac{7}{24}\\) and A is acute, find \\(\\sin A\\).", answer: "\\(\\frac{7}{25}\\)" },
        {
          prompt: "If \\(\\sin\\theta = \\frac{2}{3}\\) and θ is acute, find \\(\\cos\\theta\\).",
          answer: "\\(\\sqrt{9 - 4} = \\sqrt{5}\\), so \\(\\cos\\theta = \\frac{\\sqrt{5}}{3}\\)",
        },
        {
          prompt: "If \\(\\cos A = \\frac{20}{29}\\) and A is acute, find the value of \\(29\\sin A - 20\\tan A\\).",
          answer: "\\(\\sin A = \\frac{21}{29}\\), \\(\\tan A = \\frac{21}{20}\\), so \\(21 - 21 = 0\\)",
        },
        {
          prompt: "If \\(\\operatorname{cosec} A = \\frac{17}{15}\\) and A is acute, find \\(\\cot A\\).",
          answer: "Adjacent side 8, so \\(\\cot A = \\frac{8}{15}\\)",
        },
      ],
      pyqExampleId: "0e203918-4bcd-4c4a-b039-1e2bc8019911",
      traps: [
        {
          title: "Adding the squares when the hypotenuse is known",
          body:
            "If a leg is 12 and the hypotenuse is 13, the other leg is the square root of 169 minus 144, which is 5. Adding the squares gives the hypotenuse, and you already have it.",
        },
        {
          title: "Naming opposite and adjacent from the wrong angle",
          body:
            "In a triangle with the right angle at B, side BC faces angle A but touches angle C. Opposite and adjacent always depend on the angle in the question, so label the sides again when the question moves to another angle.",
        },
        {
          title: "Rejecting a root because the option looks different",
          body:
            "An answer such as 49 over the square root of 6 is the same number as 49 times the square root of 6, over 6. RRB often prints the second form, so rationalise your answer before you decide it is missing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbtgtr-values",
      name: "The standard angles 0°, 30°, 45°, 60° and 90°",
      intuition:
        "Two triangles carry every value you need. Half a square has angles 45°, 45° and 90° with sides 1, 1 and √2. Half an equilateral triangle has angles 30°, 60° and 90° with sides 1, √3 and 2. Read any standard ratio straight from these shapes, or scale them to find a side.",
      definition:
        "- **The sine ladder:** \\(\\sin 0^\\circ, \\sin 30^\\circ, \\sin 45^\\circ, \\sin 60^\\circ, \\sin 90^\\circ\\) are \\(\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}\\), that is \\(0, \\frac{1}{2}, \\frac{1}{\\sqrt{2}}, \\frac{\\sqrt{3}}{2}, 1\\).\n" +
        "- **Cosine** is the same ladder read from the other end. **Tangent** is sine divided by cosine: \\(0, \\frac{1}{\\sqrt{3}}, 1, \\sqrt{3}\\), and it has no value at 90°.\n" +
        "- **Side questions:** in a 30°, 60°, 90° triangle the sides are in the ratio \\(1 : \\sqrt{3} : 2\\), shortest side facing 30°, hypotenuse facing 90°. In a 45°, 45°, 90° triangle they are \\(1 : 1 : \\sqrt{2}\\). Find the scale from the one side you are given and multiply.\n" +
        "- **When it breaks:** the side ratio only works after each side is matched to the angle it faces. Check which angle the given side is opposite before you scale.",
      formula: {
        label: "Standard values and side ratios",
        latex:
          "\\sin 30^\\circ = \\cos 60^\\circ = \\frac{1}{2} \\quad \\sin 45^\\circ = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}} \\quad \\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2} \\qquad \\tan 30^\\circ = \\frac{1}{\\sqrt{3}} \\quad \\tan 45^\\circ = 1 \\quad \\tan 60^\\circ = \\sqrt{3} \\qquad 30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ:\\ 1 : \\sqrt{3} : 2 \\quad 45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ:\\ 1 : 1 : \\sqrt{2}",
      },
      authoredExample: {
        prompt:
          "In triangle PQR, \\(\\angle Q = 90^\\circ\\), \\(\\angle P = 60^\\circ\\) and PQ = 6 cm. Find QR and PR.",
        steps: [
          "PQ touches angle P, so it is adjacent to P. The third angle is \\(R = 30^\\circ\\), and PQ faces R, so PQ is the shortest side.",
          "Long way: \\(\\tan 60^\\circ = \\frac{QR}{PQ}\\) gives \\(QR = 6\\sqrt{3}\\); \\(\\cos 60^\\circ = \\frac{PQ}{PR}\\) gives \\(PR = \\frac{6}{1/2} = 12\\).",
          "Quick way: the sides are \\(1 : \\sqrt{3} : 2\\) with the shortest side 6, so they are \\(6, 6\\sqrt{3}, 12\\).",
          "Check: \\(36 + 108 = 144 = 12^2\\).",
        ],
        answer: "QR \\(= 6\\sqrt{3}\\) cm, PR \\(= 12\\) cm",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(\\sin 60^\\circ \\cos 30^\\circ + \\cos 60^\\circ \\sin 30^\\circ\\).",
        steps: [
          "\\(\\frac{\\sqrt{3}}{2} \\times \\frac{\\sqrt{3}}{2} = \\frac{3}{4}\\) and \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\).",
          "\\(\\frac{3}{4} + \\frac{1}{4} = 1\\).",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find the value of \\(\\tan^2 60^\\circ + 2\\sin^2 45^\\circ\\).", answer: "\\(3 + 1 = 4\\)" },
        {
          prompt: "In a right-angled triangle with one angle of 45°, each of the two shorter sides is 9 cm. Find the hypotenuse.",
          answer: "\\(9\\sqrt{2}\\) cm",
        },
        { prompt: "Find the value of \\(4\\sin^2 60^\\circ - \\sec^2 45^\\circ\\).", answer: "\\(3 - 2 = 1\\)" },
        {
          prompt: "In a right-angled triangle, the hypotenuse is 16 cm and one acute angle is 30°. Find the side opposite the 30° angle.",
          answer: "Half the hypotenuse: 8 cm",
        },
      ],
      pyqExampleId: "74f37390-6850-413b-9aae-32a9dfe3ec62",
      traps: [
        {
          title: "Giving 60° the sine of one half",
          body:
            "The sine of 30° is one half and the sine of 60° is √3 over 2. Cosine swaps them. If you are unsure, remember that sine grows as the angle grows, so the larger angle has the larger sine.",
        },
        {
          title: "Scaling from the side facing the wrong angle",
          body:
            "In a 30°, 60°, 90° triangle the side facing 30° is the shortest, not the side next to it. A side next to the 30° angle that is not the hypotenuse faces 60°, so it is the √3 part of the ratio.",
        },
        {
          title: "Leaving the root in a squared value",
          body:
            "The sine of 45° is 1 over √2, so its square is one half, not 1 over √2. Square both the top and the bottom.",
        },
      ],
    },
  ],
};
