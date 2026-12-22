import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_CRITERIA_NOTE: SubtopicNote = {
  subtopicName: "Criteria for Similarity of Triangles",
  title: "Tests for Similar Triangles: AAA, AA, SSS and SAS",
  oneLineDefinition:
    "Two triangles are similar if their angles match (AAA, or just AA), if all three pairs of sides are in one ratio (SSS), or if one angle matches and the two sides around it are in one ratio (SAS).",
  whyItMatters:
    "8 questions: six from 2025 and two from 2026. MCQs asked which angle or side ratio matches once two triangles are similar (2025 and 2026). Written answers proved two given triangles similar (2025), proved the SAS criterion (2025), and asked for the SAS statement with a figure (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmtr-matching-parts",
      name: "Reading matching angles and sides",
      intuition:
        "The letters of a similarity statement are a map. \\(\\triangle ABC \\sim \\triangle DEF\\) means A goes with D, B with E and C with F. Read every angle and every side ratio off that map.",
      definition:
        "- **AAA (Theorem 6.3):** if in two triangles the corresponding angles are equal, their corresponding sides are in the same ratio, and the triangles are similar.\n" +
        "- **AA:** two pairs of equal angles are enough. The third pair is then equal too, since the angles of each triangle add up to \\(180^\\circ\\).\n" +
        "- **SSS (Theorem 6.4):** if the sides of one triangle are in the same ratio as the sides of the other, their corresponding angles are equal, and the triangles are similar.\n" +
        "- **Reading the order:** \\(\\triangle ABC \\sim \\triangle DEF\\) gives \\(\\angle A = \\angle D\\), \\(\\angle B = \\angle E\\), \\(\\angle C = \\angle F\\) and \\(\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{CA}{FD}\\).\n" +
        "- **Turning a ratio over:** if \\(\\dfrac{AB}{DE} = \\dfrac{m}{n}\\), then \\(\\dfrac{DE}{AB} = \\dfrac{n}{m}\\), and the same holds for every other pair of sides.\n" +
        "- **Matching from sides:** when only side ratios are given, the vertex shared by two sides of one triangle goes with the vertex shared by their partners in the other.",
      formula: {
        label: "Matching parts of similar triangles",
        latex: "\\triangle ABC \\sim \\triangle DEF \\;\\Rightarrow\\; \\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{CA}{FD}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\) and \\(\\triangle KLM\\), \\(\\dfrac{PQ}{LM} = \\dfrac{QR}{MK} = \\dfrac{RP}{KL}\\). If \\(\\angle P = 38^\\circ\\) and \\(\\angle Q = 86^\\circ\\), find \\(\\angle K\\).",
        steps: [
          "PQ and QR meet at Q; their partners LM and MK meet at M. So Q goes with M.",
          "PQ and RP meet at P; their partners LM and KL meet at L. So P goes with L, and R goes with K.",
          "By SSS, \\(\\triangle PQR \\sim \\triangle LMK\\), so \\(\\angle K = \\angle R = 180^\\circ - 38^\\circ - 86^\\circ\\).",
        ],
        answer: "\\(\\angle K = 56^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\) and \\(\\triangle XYZ\\), \\(\\angle A = \\angle Z\\) and \\(\\angle B = \\angle X\\). Complete the statement: \\(\\triangle ABC \\sim \\triangle\\) ____.",
        steps: [
          "A goes with Z and B goes with X.",
          "The third angles are then equal too, so C goes with Y.",
        ],
        answer: "\\(\\triangle ZXY\\)",
      },
      practiceSet: [
        { prompt: "Two angles of one triangle are \\(50^\\circ\\) and \\(65^\\circ\\). Two angles of another are \\(65^\\circ\\) and \\(65^\\circ\\). Are the triangles similar?", answer: "Yes, by AA: both triangles have angles \\(50^\\circ\\), \\(65^\\circ\\) and \\(65^\\circ\\)" },
        { prompt: "Are triangles with sides 4 cm, 6 cm, 8 cm and 6 cm, 9 cm, 12 cm similar?", answer: "Yes, by SSS: each ratio is \\(\\dfrac{2}{3}\\)" },
      ],
      pyqExampleId: "78a896fb-1386-4349-bd92-eab44f1e7c32",
      traps: [
        {
          title: "Matching by alphabet",
          body: "If \\(\\angle D = \\angle Q\\) and \\(\\angle E = \\angle R\\), then F goes with P. Pairing D with P just because both come first in their names is the usual slip.",
        },
        {
          title: "A ratio turned over is a new number",
          body: "\\(\\dfrac{DE}{AB}\\) is the upside-down form of \\(\\dfrac{AB}{DE}\\), not the same fraction. Read which side is on top in the question before you choose.",
        },
        {
          title: "Squaring a side ratio by habit",
          body: "Only areas need the square. Sides in the ratio 2 : 7 stay 2 : 7; the option 4 : 49 is the area answer, not the side answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-sas-statement",
      name: "The SAS criterion: statement and proof",
      intuition:
        "Fix one angle and the two arms around it. The third side is then forced: it just joins the ends of the arms. So two triangles with a matching angle and arms in one ratio are scaled copies of each other.",
      definition:
        "- **Theorem 6.5 (SAS):** if one angle of a triangle is equal to one angle of the other triangle and the sides including these angles are proportional, then the two triangles are similar.\n" +
        "- **Figure in words:** draw \\(\\triangle ABC\\) and a larger \\(\\triangle DEF\\), mark \\(\\angle A\\) and \\(\\angle D\\) with the same arc, and write \\(\\dfrac{AB}{DE} = \\dfrac{AC}{DF}\\) beside them.\n" +
        "- **Given:** \\(\\angle A = \\angle D\\) and \\(\\dfrac{AB}{DE} = \\dfrac{AC}{DF}\\), with \\(\\triangle ABC\\) the smaller. **To prove:** \\(\\triangle ABC \\sim \\triangle DEF\\).\n" +
        "- **Construction:** mark P on DE and Q on DF with \\(DP = AB\\) and \\(DQ = AC\\), and join PQ.\n" +
        "- \\(\\triangle ABC \\cong \\triangle DPQ\\) by SAS congruence, so \\(\\angle B = \\angle DPQ\\) and \\(\\angle C = \\angle DQP\\).\n" +
        "- \\(\\dfrac{DP}{DE} = \\dfrac{DQ}{DF}\\), so PQ cuts DE and DF in the same ratio and \\(PQ \\parallel EF\\) (converse of the Basic Proportionality Theorem).\n" +
        "- So \\(\\angle DPQ = \\angle E\\) and \\(\\angle DQP = \\angle F\\) (corresponding angles), giving \\(\\angle B = \\angle E\\) and \\(\\angle C = \\angle F\\).\n" +
        "- All three angles match, so \\(\\triangle ABC \\sim \\triangle DEF\\) (AAA).",
      formula: {
        label: "SAS similarity",
        latex: "\\angle A = \\angle D,\\ \\frac{AB}{DE} = \\frac{AC}{DF} \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle DEF",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), \\(PQ = 6\\) cm, \\(PR = 9\\) cm and \\(\\angle P = 55^\\circ\\). In \\(\\triangle XYZ\\), \\(XY = 4\\) cm, \\(XZ = 6\\) cm and \\(\\angle X = 55^\\circ\\). Show that the triangles are similar.",
        steps: [
          "\\(\\angle P = \\angle X = 55^\\circ\\).",
          "\\(\\dfrac{PQ}{XY} = \\dfrac{6}{4} = \\dfrac{3}{2}\\) and \\(\\dfrac{PR}{XZ} = \\dfrac{9}{6} = \\dfrac{3}{2}\\).",
          "The equal angles lie between these sides, so \\(\\triangle PQR \\sim \\triangle XYZ\\) (SAS similarity).",
        ],
        answer: "\\(\\triangle PQR \\sim \\triangle XYZ\\), by SAS",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(\\angle B = 70^\\circ\\), \\(AB = 5\\) cm and \\(AC = 8\\) cm. In \\(\\triangle DEF\\), \\(\\angle E = 70^\\circ\\), \\(DE = 10\\) cm and \\(DF = 16\\) cm. Does SAS prove them similar?",
        steps: [
          "The sides in one ratio are AB, AC and DE, DF (each ratio \\(\\dfrac{1}{2}\\)).",
          "The angle between AB and AC is \\(\\angle A\\), not \\(\\angle B\\), so the equal angle is not the included one.",
        ],
        answer: "No. SAS needs the equal angle between the proportional sides.",
      },
      practiceSet: [
        { prompt: "Which congruence rule is used inside the proof of the SAS similarity criterion?", answer: "SAS congruence: \\(\\triangle ABC \\cong \\triangle DPQ\\)" },
        { prompt: "In the proof of the SAS similarity criterion, why is PQ parallel to EF?", answer: "Because \\(\\dfrac{DP}{DE} = \\dfrac{DQ}{DF}\\): PQ divides DE and DF in the same ratio, so the converse of the Basic Proportionality Theorem applies" },
      ],
      pyqExampleId: "29f4e84f-8bcc-41cb-b336-4d5cda62dd21",
      traps: [
        {
          title: "An angle that is not included",
          body: "In SAS the equal angle must sit between the two proportional sides. An equal angle anywhere else proves nothing.",
        },
        {
          title: "A figure question needs a figure",
          body: "When the question says 'represent with figure', draw both triangles, mark the equal angles with the same arc and write the ratio beside them. The statement alone leaves the figure's mark unearned.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-prove-similar",
      name: "Proving two given triangles similar",
      intuition:
        "Most of these proofs need only two equal angles. Look for them in a few places: a common angle, a pair made by parallel lines, a pair of right angles, or the equal base angles of an isosceles triangle.",
      definition:
        "- Begin with 'In \\(\\triangle \\ldots\\) and \\(\\triangle \\ldots\\):', writing matching vertices in the same order.\n" +
        "- Give two equal angles, each with its reason: **common angle**, **vertically opposite angles**, **alternate** or **corresponding angles** (parallel lines), **opposite angles of a parallelogram**, **angles opposite equal sides**, or **both \\(90^\\circ\\)**.\n" +
        "- End with the test in brackets: (AA similarity).\n" +
        "- **With medians:** if D and M are the mid-points of BC and QR, then \\(\\dfrac{BC}{QR} = \\dfrac{BD}{QM}\\). Prove the small triangles ABD and PQM similar by SSS first, then use their equal angle B and Q for SAS on the whole triangles.",
      formula: {
        label: "AA similarity",
        latex: "\\angle A = \\angle P,\\ \\angle B = \\angle Q \\;\\Rightarrow\\; \\triangle ABC \\sim \\triangle PQR",
      },
      authoredExample: {
        prompt: "ABCD is a trapezium with \\(AB \\parallel DC\\). Its diagonals AC and BD meet at O. Prove that \\(\\triangle AOB \\sim \\triangle COD\\).",
        steps: [
          "In \\(\\triangle AOB\\) and \\(\\triangle COD\\):",
          "\\(\\angle AOB = \\angle COD\\) (vertically opposite angles).",
          "\\(AB \\parallel DC\\) and AC is a transversal, so \\(\\angle OAB = \\angle OCD\\) (alternate angles).",
          "So \\(\\triangle AOB \\sim \\triangle COD\\) (AA similarity).",
        ],
        answer: "Proved, by AA similarity",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), \\(\\angle Q = 90^\\circ\\) and S is a point on PR with \\(QS \\perp PR\\). Name a triangle similar to \\(\\triangle PQR\\) that contains \\(\\angle R\\), with the reasons.",
        steps: [
          "\\(\\angle R\\) is common to \\(\\triangle QSR\\) and \\(\\triangle PQR\\).",
          "\\(\\angle QSR = \\angle PQR = 90^\\circ\\).",
        ],
        answer: "\\(\\triangle QSR \\sim \\triangle PQR\\) (AA similarity)",
      },
      practiceSet: [
        { prompt: "Name two reasons, other than parallel lines, that can make two angles equal in a similarity proof.", answer: "Any two of: a common angle, vertically opposite angles, both angles \\(90^\\circ\\), angles opposite equal sides" },
        { prompt: "In \\(\\triangle ABC\\) and \\(\\triangle PQR\\), \\(\\angle B = \\angle Q = 90^\\circ\\) and \\(\\angle C = \\angle R\\). Which test proves them similar?", answer: "AA similarity" },
      ],
      pyqExampleId: "9b1865f1-410b-4d75-aaa7-dd6edc449b1c",
      traps: [
        {
          title: "A produced side keeps its angle",
          body: "When E lies on CB produced, angle ECF is still angle ACB: the line CB only got longer. Say so in a bracket before you use it.",
        },
        {
          title: "Neighbouring angles of a parallelogram",
          body: "Opposite angles of a parallelogram are equal; neighbouring angles add up to \\(180^\\circ\\). Use an opposite pair as your equal angles.",
        },
        {
          title: "Ending without the test",
          body: "Close every proof with the test in brackets (AA, SSS or SAS). A proof that names the triangles similar but gives no test is short of its last step.",
        },
      ],
    },
  ],
};
