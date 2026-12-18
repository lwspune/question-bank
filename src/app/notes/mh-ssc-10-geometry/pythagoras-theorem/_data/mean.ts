import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_PY_MEAN_NOTE: SubtopicNote = {
  subtopicName: "Theorem of Geometric Mean",
  title: "The Theorem of Geometric Mean",
  oneLineDefinition:
    "In a right angled triangle, the perpendicular from the right angle to the hypotenuse is the geometric mean of the two segments into which it divides the hypotenuse.",
  whyItMatters:
    "10 questions, four of them from board papers (2019, 2020, 2024 and 2025), each a one, two or three mark item that gives the two parts of the hypotenuse and asks for the perpendicular. The textbook rows go further and find a segment, the hypotenuse and the sides.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssg-py-geo-mean",
      name: "The perpendicular is the geometric mean of the two segments",
      intuition:
        "The perpendicular cuts the hypotenuse into two pieces. Multiply the pieces and take the square root: that is the length of the perpendicular.",
      definition:
        "- **Theorem of geometric mean:** in a right angled triangle, the perpendicular segment to the hypotenuse from the opposite vertex is the geometric mean of the segments into which the hypotenuse is divided.\n" +
        "- **Proof outline:** in right angled \\(\\triangle PQR\\), seg \\(QS \\perp\\) hypotenuse PR.\n" +
        "- \\(\\triangle QSR \\sim \\triangle PSQ\\) ... similarity of right angled triangles.\n" +
        "- \\(\\dfrac{QS}{PS} = \\dfrac{SR}{QS}\\) ... corresponding sides.\n" +
        "- \\(QS^2 = PS \\times SR\\), so seg QS is the geometric mean of seg PS and seg SR.\n" +
        "- The two segments are **parts of the hypotenuse**, not sides of the triangle.\n" +
        "- Simplify the root as the book does: \\(\\sqrt{10 \\times 8} = \\sqrt{5 \\times 16} = 4\\sqrt{5}\\).",
      formula: {
        label: "Theorem of geometric mean",
        latex: "QS^2 = PS \\times SR",
        symbols: [
          { symbol: "\\(QS\\)", meaning: "perpendicular from the right angle to the hypotenuse" },
          { symbol: "\\(PS,\\ SR\\)", meaning: "the two parts of the hypotenuse" },
        ],
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle ABC = 90^\\circ\\), seg \\(BD \\perp\\) seg AC, \\(AD = 5\\) and \\(DC = 20\\). Find BD.",
        steps: [
          "In right angled \\(\\triangle ABC\\), seg BD \\(\\perp\\) hypotenuse AC.",
          "\\(BD^2 = AD \\times DC\\) .......... theorem of geometric mean",
          "\\(BD^2 = 5 \\times 20 = 100\\)",
          "\\(BD = 10\\) .......... length is positive",
        ],
        answer: "BD = 10",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle PQR = 90^\\circ\\), seg \\(QS \\perp\\) seg PR, \\(PS = 2\\) and \\(SR = 32\\). Find QS.",
        steps: [
          "\\(QS^2 = PS \\times SR = 2 \\times 32 = 64\\)",
          "\\(QS = 8\\)",
        ],
        answer: "QS = 8",
      },
      practiceSet: [
        { prompt: "The altitude on the hypotenuse of a right angled triangle divides it into parts 3 cm and 27 cm. Find the altitude.", answer: "\\(\\sqrt{3 \\times 27} = \\sqrt{81} = 9\\) cm" },
        { prompt: "The altitude on the hypotenuse divides it into parts 6 and 10. Find the altitude.", answer: "\\(\\sqrt{60} = \\sqrt{4 \\times 15} = 2\\sqrt{15}\\)" },
        { prompt: "The altitude on the hypotenuse of a right angled triangle is 6 and one part of the hypotenuse is 3. Find the other part.", answer: "\\(\\dfrac{36}{3} = 12\\)" },
      ],
      pyqExampleId: "d8382c38-a4ac-4a9b-b398-633e55f9e168",
      traps: [
        {
          title: "Using a side instead of a segment",
          body: "The product is of the two pieces of the HYPOTENUSE. A side of the triangle, such as PQ, never goes into \\(QS^2 = PS \\times SR\\).",
        },
        {
          title: "Forgetting the square root",
          body: "With parts 5 and 20, \\(5 \\times 20 = 100\\) is \\(BD^2\\). The perpendicular is \\(\\sqrt{100} = 10\\), not 100.",
        },
        {
          title: "Leaving a root that can be simplified",
          body: "Write \\(\\sqrt{80}\\) as \\(4\\sqrt{5}\\): take out the largest square factor, as the book does in its solved example.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssg-py-mean-segments",
      name: "Finding a segment, the hypotenuse and the sides",
      intuition:
        "If the perpendicular and one piece are known, the theorem gives the other piece. Then the hypotenuse is the two pieces added, and each side comes from Pythagoras in a small right triangle.",
      definition:
        "- **Other segment:** from \\(QS^2 = PS \\times SR\\), \\(SR = \\dfrac{QS^2}{PS}\\).\n" +
        "- **Hypotenuse:** \\(PR = PS + SR\\) (P-S-R).\n" +
        "- **Sides:** \\(\\angle QSP = \\angle QSR = 90^\\circ\\), so use Pythagoras in the small triangles: \\(PQ^2 = QS^2 + PS^2\\) and \\(QR^2 = QS^2 + SR^2\\).\n" +
        "- The book's example: \\(PS = 10\\), \\(SR = 8\\) give \\(QS = 4\\sqrt{5}\\), \\(QR = 12\\) and \\(PQ = 6\\sqrt{5}\\).\n" +
        "- Each side is found in the small triangle that contains it: PQ with PS, QR with SR.",
      formula: {
        label: "The other segment and the hypotenuse",
        latex: "SR = \\frac{QS^2}{PS}, \\qquad PR = PS + SR",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle PQR = 90^\\circ\\), seg \\(QS \\perp\\) seg PR, \\(QS = 6\\) and \\(PS = 4\\). Find SR, PR and QR.",
        steps: [
          "\\(QS^2 = PS \\times SR\\) .......... theorem of geometric mean",
          "\\(36 = 4 \\times SR\\), so \\(SR = 9\\)",
          "\\(PR = PS + SR = 4 + 9 = 13\\) .......... P-S-R",
          "In \\(\\triangle QSR\\), \\(QR^2 = QS^2 + SR^2 = 36 + 81 = 117\\) .......... Pythagoras theorem",
          "\\(QR = \\sqrt{117} = \\sqrt{9 \\times 13} = 3\\sqrt{13}\\)",
        ],
        answer: "SR = 9, PR = 13 and QR = 3√13",
      },
      selfCheckExample: {
        prompt: "In right angled \\(\\triangle ABC\\), \\(\\angle B = 90^\\circ\\), seg \\(BD \\perp\\) hypotenuse AC, \\(BD = 12\\) and \\(AD = 9\\). Find DC and AC.",
        steps: [
          "\\(BD^2 = AD \\times DC\\), so \\(144 = 9 \\times DC\\) and \\(DC = 16\\).",
          "\\(AC = AD + DC = 9 + 16 = 25\\).",
        ],
        answer: "DC = 16 and AC = 25",
      },
      practiceSet: [
        { prompt: "The altitude on the hypotenuse of a right angled triangle is 15 and one part of the hypotenuse is 9. Find the other part and the hypotenuse.", answer: "\\(\\dfrac{225}{9} = 25\\); hypotenuse \\(9 + 25 = 34\\)" },
        { prompt: "In \\(\\triangle LMN\\), \\(\\angle M = 90^\\circ\\), seg \\(MP \\perp\\) LN, \\(LP = 2\\) and \\(PN = 8\\). Find MP, LM and MN.", answer: "\\(MP = 4\\); \\(LM = \\sqrt{16 + 4} = 2\\sqrt{5}\\); \\(MN = \\sqrt{16 + 64} = 4\\sqrt{5}\\)" },
      ],
      pyqExampleId: "9cda7dd6-9883-4169-93e5-aeece4e848c9",
      traps: [
        {
          title: "Stopping at the segment when the hypotenuse is asked",
          body: "The theorem gives the missing piece. If the question asks for the whole hypotenuse, add the two pieces in a last line.",
        },
        {
          title: "Taking a side from the wrong small triangle",
          body: "PQ lies in \\(\\triangle PSQ\\), so \\(PQ^2 = QS^2 + PS^2\\). Using SR there gives QR's length instead.",
        },
      ],
    },
  ],
};
