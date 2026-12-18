import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_PY_APPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Application of Pythagoras Theorem",
  title: "Application of Pythagoras Theorem: the Side Opposite an Acute or an Obtuse Angle",
  oneLineDefinition:
    "With a perpendicular from a vertex to the opposite side, Pythagoras theorem gives the square of the side opposite an acute angle or an obtuse angle in terms of the other two sides.",
  whyItMatters:
    "4 questions, all from the book and none from board papers: the two solved examples for the side opposite an acute angle and an obtuse angle, Practice set 2.2 Q.3 and Problem set 2 Q.13. Learn them because the proof of Apollonius theorem is built from these two results.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssg-py-acute-side",
      name: "The side opposite an acute angle",
      intuition:
        "When the angle at C is acute, the foot of the perpendicular from A falls inside BC. The square of AB is then a little LESS than the sum of the other two squares.",
      definition:
        "- **Result:** in \\(\\triangle ABC\\), if \\(\\angle C\\) is acute and seg \\(AD \\perp\\) seg BC, then \\(AB^2 = BC^2 + AC^2 - 2BC \\times DC\\).\n" +
        "- **Proof outline:** let \\(AB = c\\), \\(AC = b\\), \\(AD = p\\), \\(BC = a\\), \\(DC = x\\), so \\(BD = a - x\\).\n" +
        "- In \\(\\triangle ADB\\): \\(c^2 = (a - x)^2 + p^2 = a^2 - 2ax + x^2 + p^2\\) ... (I).\n" +
        "- In \\(\\triangle ADC\\): \\(b^2 = p^2 + x^2\\), so \\(p^2 = b^2 - x^2\\) ... (II).\n" +
        "- Substituting (II) in (I): \\(c^2 = a^2 + b^2 - 2ax\\), that is \\(AB^2 = BC^2 + AC^2 - 2BC \\times DC\\).\n" +
        "- DC is measured from C, the vertex with the acute angle, to the foot D.",
      formula: {
        label: "Side opposite an acute angle C",
        latex: "AB^2 = BC^2 + AC^2 - 2\\,BC \\times DC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle C\\) is acute and seg \\(AD \\perp\\) seg BC. If \\(BC = 10\\), \\(AC = 8\\) and \\(DC = 3\\), find AB.",
        steps: [
          "\\(AB^2 = BC^2 + AC^2 - 2BC \\times DC\\) .......... application of Pythagoras theorem",
          "\\(AB^2 = 100 + 64 - 2 \\times 10 \\times 3 = 164 - 60 = 104\\)",
          "\\(AB = \\sqrt{104} = \\sqrt{4 \\times 26} = 2\\sqrt{26}\\)",
        ],
        answer: "AB = 2√26",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle C\\) is acute, seg \\(AD \\perp\\) seg BC, \\(BC = 7\\), \\(AC = 5\\) and \\(DC = 4\\). Find AB.",
        steps: [
          "\\(AB^2 = 49 + 25 - 2 \\times 7 \\times 4 = 74 - 56 = 18\\)",
          "\\(AB = \\sqrt{18} = 3\\sqrt{2}\\)",
        ],
        answer: "AB = 3√2",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle PQR\\), \\(\\angle R\\) is acute, seg \\(PT \\perp\\) seg QR, \\(QR = 12\\), \\(PR = 9\\) and \\(TR = 6\\). Find PQ.", answer: "\\(PQ^2 = 144 + 81 - 144 = 81\\), so \\(PQ = 9\\)" },
      ],
      pyqExampleId: "ddfd0efa-b582-4319-8f06-44605845337a",
      traps: [
        {
          title: "Using plus for an acute angle",
          body: "The side opposite an ACUTE angle takes \\(-2BC \\times DC\\); the side opposite an OBTUSE angle takes \\(+2BC \\times CD\\). Decide which angle the side faces before writing the sign.",
        },
        {
          title: "Measuring the segment from the wrong vertex",
          body: "In \\(AB^2 = BC^2 + AC^2 - 2BC \\times DC\\), DC runs from C (the acute angle) to the foot D. Using BD instead gives a wrong length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-obtuse-side",
      name: "The side opposite an obtuse angle",
      intuition:
        "When the angle at C is obtuse, the foot of the perpendicular from A falls outside, on BC produced. The square of AB is then MORE than the sum of the other two squares.",
      definition:
        "- **Result:** in \\(\\triangle ABC\\), if \\(\\angle ACB\\) is obtuse and seg \\(AD \\perp\\) seg BC (D on BC produced), then \\(AB^2 = BC^2 + AC^2 + 2BC \\times CD\\).\n" +
        "- **Proof outline:** let \\(AD = p\\), \\(AC = b\\), \\(AB = c\\), \\(BC = a\\), \\(DC = x\\), so \\(DB = a + x\\).\n" +
        "- In \\(\\triangle ADB\\): \\(c^2 = (a + x)^2 + p^2 = a^2 + 2ax + x^2 + p^2\\) ... (I).\n" +
        "- In \\(\\triangle ADC\\): \\(b^2 = x^2 + p^2\\), so \\(p^2 = b^2 - x^2\\) ... (II).\n" +
        "- Substituting (II) in (I): \\(c^2 = a^2 + 2ax + b^2\\), that is \\(AB^2 = BC^2 + AC^2 + 2BC \\times CD\\).\n" +
        "- **With a median** (Practice set 2.2 Q.3): if PS is the median of \\(\\triangle PQR\\) and \\(PT \\perp QR\\) with Q-T-S-R, then \\(\\angle PSR\\) is obtuse and \\(\\angle PSQ\\) is acute, so \\(PR^2 = PS^2 + SR^2 + 2SR \\times ST\\) and \\(PQ^2 = PS^2 + QS^2 - 2QS \\times ST\\), with \\(QS = SR = \\dfrac{QR}{2}\\).",
      formula: {
        label: "Side opposite an obtuse angle C",
        latex: "AB^2 = BC^2 + AC^2 + 2\\,BC \\times CD",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle ACB\\) is obtuse and seg \\(AD \\perp\\) seg BC produced. If \\(BC = 5\\), \\(AC = 4\\) and \\(CD = 2\\), find AB.",
        steps: [
          "\\(AB^2 = BC^2 + AC^2 + 2BC \\times CD\\) .......... application of Pythagoras theorem",
          "\\(AB^2 = 25 + 16 + 2 \\times 5 \\times 2 = 41 + 20 = 61\\)",
          "\\(AB = \\sqrt{61}\\)",
        ],
        answer: "AB = √61",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle ACB\\) is obtuse, seg \\(AD \\perp\\) seg BC produced, \\(BC = 6\\), \\(AC = 5\\) and \\(CD = 3\\). Find \\(AB^2\\).",
        steps: [
          "\\(AB^2 = 36 + 25 + 2 \\times 6 \\times 3\\)",
          "\\(= 61 + 36 = 97\\)",
        ],
        answer: "AB² = 97",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle PQR\\), \\(\\angle PRQ\\) is obtuse, seg \\(PT \\perp\\) seg QR produced, \\(QR = 3\\), \\(PR = 5\\) and \\(RT = 4\\). Find \\(PQ^2\\).", answer: "\\(9 + 25 + 2 \\times 3 \\times 4 = 58\\)" },
      ],
      pyqExampleId: "0cd3dd71-b82a-43ad-9521-c75aa5d8b610",
      traps: [
        {
          title: "Putting the foot of the perpendicular inside BC",
          body: "For an obtuse angle at C the foot D lies on BC produced beyond C, so \\(DB = BC + CD\\), not \\(BC - CD\\). Draw the figure first.",
        },
      ],
    },
  ],
};
