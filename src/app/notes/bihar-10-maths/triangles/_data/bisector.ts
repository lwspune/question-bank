import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_BISECTOR_NOTE: SubtopicNote = {
  subtopicName: "Angle Bisector Theorem",
  title: "The Angle Bisector Theorem",
  oneLineDefinition:
    "The bisector of an angle of a triangle divides the opposite side in the ratio of the two sides that form the angle.",
  whyItMatters:
    "2 questions, both MCQs: a 2024 item found one part of the opposite side from the three sides, and a 2026 item asked what kind of triangle has an angle bisector that also bisects the opposite side.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmtr-bisector-ratio",
      name: "The ratio the bisector makes",
      intuition:
        "The longer arm of the angle pushes the foot of the bisector away from itself. The two parts of the opposite side come out in the same ratio as the two arms.",
      definition:
        "- **Theorem:** in \\(\\triangle ABC\\), if AD bisects \\(\\angle BAC\\) and meets BC at D, then \\(\\dfrac{BD}{DC} = \\dfrac{AB}{AC}\\).\n" +
        "- BD touches AB and DC touches AC: each part goes with the side it meets.\n" +
        "- To find a part: \\(BD = \\dfrac{AB}{AB + AC} \\times BC\\) and \\(DC = \\dfrac{AC}{AB + AC} \\times BC\\).\n" +
        "- **Proof idea:** draw \\(CE \\parallel DA\\) to meet BA produced at E. The two angle pairs this makes show \\(\\angle AEC = \\angle ACE\\), so \\(AE = AC\\). The Basic Proportionality Theorem in \\(\\triangle BCE\\) then gives \\(\\dfrac{BD}{DC} = \\dfrac{BA}{AE} = \\dfrac{AB}{AC}\\).\n" +
        "- **Syllabus:** this theorem is not in the present NCERT book; Bihar asked it in 2024 and 2026.",
      formula: {
        label: "Angle bisector theorem",
        latex: "\\frac{BD}{DC} = \\frac{AB}{AC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), PS bisects \\(\\angle QPR\\) and meets QR at S. \\(PQ = 8\\) cm, \\(PR = 12\\) cm and \\(QR = 9\\) cm. Find QS and SR.",
        steps: [
          "\\(\\dfrac{QS}{SR} = \\dfrac{PQ}{PR} = \\dfrac{8}{12} = \\dfrac{2}{3}\\).",
          "QR is \\(2 + 3 = 5\\) parts, so one part is \\(9 \\div 5 = 1.8\\) cm.",
          "\\(QS = 2 \\times 1.8 = 3.6\\) cm and \\(SR = 3 \\times 1.8 = 5.4\\) cm.",
        ],
        answer: "\\(QS = 3.6\\) cm and \\(SR = 5.4\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle XYZ\\), XM bisects \\(\\angle X\\) and meets YZ at M. \\(YM = 2\\) cm, \\(MZ = 3\\) cm and \\(XY = 5\\) cm. Find XZ.",
        steps: [
          "\\(\\dfrac{YM}{MZ} = \\dfrac{XY}{XZ}\\), so \\(\\dfrac{2}{3} = \\dfrac{5}{XZ}\\).",
          "\\(XZ = \\dfrac{5 \\times 3}{2}\\).",
        ],
        answer: "\\(XZ = 7.5\\) cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), the bisector of \\(\\angle A\\) meets BC at D. If \\(AB : AC = 3 : 4\\), find \\(BD : DC\\).", answer: "\\(3 : 4\\)" },
        { prompt: "State the angle bisector theorem.", answer: "The bisector of an angle of a triangle divides the opposite side in the ratio of the other two sides" },
      ],
      pyqExampleId: "96b647dd-27bb-4a59-a450-affb2e91d940",
      traps: [
        {
          title: "Pairing a part with the far side",
          body: "BD lies next to AB, so BD goes with AB. Writing BD/DC = AC/AB swaps the two parts, and the swapped value is usually among the options.",
        },
        {
          title: "The bisector does not halve the side",
          body: "The bisector of an angle cuts the opposite side into two equal parts only when the two arms of the angle are equal. In general the parts are unequal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-bisector-isosceles",
      name: "When the bisector also bisects the side",
      intuition:
        "If the foot of the bisector is the mid-point, the two parts are equal, so the ratio of the arms is 1. Equal arms make the triangle isosceles.",
      definition:
        "- If AD bisects \\(\\angle A\\) and \\(BD = DC\\), then \\(\\dfrac{AB}{AC} = \\dfrac{BD}{DC} = 1\\), so \\(AB = AC\\).\n" +
        "- The triangle is therefore **isosceles**, with the bisected angle at its top vertex.\n" +
        "- In an isosceles triangle the bisector of the top angle is also the median and the altitude to the base.\n" +
        "- An equilateral triangle is a special isosceles triangle, but the general answer is isosceles: nothing forces the third side to equal the other two.",
      formula: {
        label: "A bisector that is also a median",
        latex: "BD = DC \\;\\Rightarrow\\; \\frac{AB}{AC} = 1 \\;\\Rightarrow\\; AB = AC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle KLM\\), KN bisects \\(\\angle K\\) and meets LM at its mid-point N. If \\(KL = 7.2\\) cm, find KM.",
        steps: [
          "\\(\\dfrac{KL}{KM} = \\dfrac{LN}{NM} = 1\\), since N is the mid-point.",
          "So \\(KM = KL\\).",
        ],
        answer: "\\(KM = 7.2\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), \\(PQ = PR\\) and the bisector of \\(\\angle P\\) meets QR at S. If \\(QR = 11\\) cm, find QS.",
        steps: [
          "\\(\\dfrac{QS}{SR} = \\dfrac{PQ}{PR} = 1\\).",
          "So S is the mid-point of QR.",
        ],
        answer: "\\(QS = 5.5\\) cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(AB = AC\\) and AD bisects \\(\\angle A\\), meeting BC at D. What angle does AD make with BC?", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "aaccbb5e-c6e9-4c2a-89e8-77aff5ad1bb9",
      traps: [
        {
          title: "Equilateral is too narrow",
          body: "If the bisector of one angle bisects the opposite side, you only know that two sides are equal. That makes the triangle isosceles; equilateral needs all three sides equal.",
        },
      ],
    },
  ],
};
