import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_SI_BISECTOR_NOTE: SubtopicNote = {
  subtopicName: "Property of an Angle Bisector of a Triangle",
  title: "The Angle Bisector Property of a Triangle",
  oneLineDefinition:
    "The bisector of an angle of a triangle divides the side opposite to the angle in the ratio of the remaining sides; conversely, a ray that divides the opposite side in that ratio bisects the angle.",
  whyItMatters:
    "12 questions, three of them from board papers: a missing side or segment from the bisector ratio in 2016, 2017 and 2025. The board also asked the property in 2019, 2024 and 2026, inside activities and short sums that sit on the basic proportionality theorem page, so learn the ratio and its proof together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgsi-bisector-theorem",
      name: "The bisector divides the opposite side in the ratio of the sides",
      intuition:
        "The longer side pulls the bisector's foot away from itself: the piece of the opposite side next to the longer side is the longer piece.",
      definition:
        "- **Theorem:** the bisector of an angle of a triangle divides the side opposite to the angle in the ratio of the remaining sides.\n" +
        "- In \\(\\triangle ABC\\), if the bisector of \\(\\angle C\\) meets seg AB at E, then \\(\\dfrac{AE}{EB} = \\dfrac{AC}{CB}\\).\n" +
        "- **Proof outline** (construction: draw a line through B parallel to ray CE; extend AC to meet it at D):\n" +
        "- \\(\\angle ACE \\cong \\angle CDB\\) ... corresponding angles (AD a transversal) ... (I).\n" +
        "- \\(\\angle ECB \\cong \\angle CBD\\) ... alternate angles (BC a transversal) ... (II).\n" +
        "- \\(\\angle ACE \\cong \\angle ECB\\) ... given ... (III). So \\(\\angle CBD \\cong \\angle CDB\\), and in \\(\\triangle CBD\\), \\(CB = CD\\) ... (IV) (sides opposite congruent angles).\n" +
        "- In \\(\\triangle ABD\\), seg \\(EC \\parallel\\) seg BD, so \\(\\dfrac{AE}{EB} = \\dfrac{AC}{CD}\\) ... (V) basic proportionality theorem.\n" +
        "- From (IV) and (V): \\(\\dfrac{AE}{EB} = \\dfrac{AC}{CB}\\).",
      formula: {
        label: "Angle bisector property",
        latex: "\\frac{AE}{EB} = \\frac{AC}{CB}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), ray AD bisects \\(\\angle BAC\\) with D on side BC. If \\(AB = 12\\), \\(AC = 9\\) and \\(BD = 4\\), find DC.",
        steps: [
          "\\(\\dfrac{AB}{AC} = \\dfrac{BD}{DC}\\) .......... property of an angle bisector of a triangle",
          "\\(\\dfrac{12}{9} = \\dfrac{4}{DC}\\)",
          "\\(DC = \\dfrac{4 \\times 9}{12} = 3\\)",
        ],
        answer: "DC = 3",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), ray PM bisects \\(\\angle P\\) with M on QR. If \\(PQ = 7\\), \\(PR = 5\\) and \\(QR = 9\\), find QM.",
        steps: [
          "\\(\\dfrac{QM}{MR} = \\dfrac{PQ}{PR} = \\dfrac{7}{5}\\), so QR is split into 7 + 5 = 12 equal parts.",
          "\\(QM = 9 \\times \\dfrac{7}{12} = 5.25\\)",
        ],
        answer: "QM = 5.25",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle XYZ\\), seg YW bisects \\(\\angle Y\\) with W on XZ. \\(XY = 4\\), \\(YZ = 10\\), \\(XW = 2\\). Find WZ.", answer: "\\(\\dfrac{4}{10} = \\dfrac{2}{WZ}\\), so \\(WZ = 5\\)" },
        { prompt: "In \\(\\triangle ABC\\), seg BD bisects \\(\\angle B\\) with D on AC. \\(AB = 3\\), \\(BC = 5\\), \\(AD = x\\), \\(DC = x + 1\\). Find \\(x\\).", answer: "\\(3(x + 1) = 5x\\), so \\(x = 1.5\\)" },
        { prompt: "In \\(\\triangle LMN\\), ray MT bisects \\(\\angle M\\) with T on LN. \\(LM = 10\\), \\(MN = 15\\), \\(LN = 12.5\\). Find LT and TN.", answer: "\\(LT : TN = 2 : 3\\), so \\(LT = 5\\) and \\(TN = 7.5\\)" },
      ],
      pyqExampleId: "506ab9fb-b03f-49ee-833f-21b2153bfb78",
      traps: [
        {
          title: "Using the third side in the ratio",
          body: "The ratio uses the two sides that form the bisected angle. The side that is cut never appears on the side-ratio part.",
        },
        {
          title: "Turning one fraction upside down",
          body: "Keep the same vertex on top on both sides: \\(\\dfrac{AE}{EB} = \\dfrac{AC}{CB}\\), where AE and AC both start at A.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-bisector-converse",
      name: "The converse and proofs with two bisectors",
      intuition:
        "If the two pieces of a side are in the same ratio as the two sides next to them, the ray to that point must cut the angle exactly in half.",
      definition:
        "- **Converse of the angle bisector theorem:** in \\(\\triangle ABC\\), if D on side BC is such that \\(\\dfrac{AB}{AC} = \\dfrac{BD}{DC}\\), then ray AD bisects \\(\\angle BAC\\).\n" +
        "- To **test** whether a ray is a bisector, work out both ratios and compare them.\n" +
        "- **Proofs with two bisectors:** write the bisector ratio in each of two triangles, show the side ratios are equal (a median gives \\(MQ = MR\\); an isosceles triangle gives \\(AB = AC\\)), then use the **converse of the basic proportionality theorem**.\n" +
        "- Median PM of \\(\\triangle PQR\\), bisectors of \\(\\angle PMQ\\) and \\(\\angle PMR\\) meeting PQ at X and PR at Y: \\(\\dfrac{PX}{XQ} = \\dfrac{MP}{MQ} = \\dfrac{MP}{MR} = \\dfrac{PY}{YR}\\), so \\(XY \\parallel QR\\).",
      formula: {
        label: "Converse",
        latex: "\\frac{AB}{AC} = \\frac{BD}{DC} \\;\\Rightarrow\\; \\angle BAD \\cong \\angle DAC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), point M lies on QR. \\(PQ = 8\\), \\(PR = 10\\), \\(QM = 4.8\\) and \\(MR = 6\\). Is ray PM the bisector of \\(\\angle QPR\\)?",
        steps: [
          "\\(\\dfrac{PQ}{PR} = \\dfrac{8}{10} = \\dfrac{4}{5}\\)",
          "\\(\\dfrac{QM}{MR} = \\dfrac{4.8}{6} = \\dfrac{4}{5}\\)",
          "The ratios are equal, so ray PM bisects \\(\\angle QPR\\) .......... converse of the angle bisector theorem",
        ],
        answer: "Yes, ray PM is the bisector",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), D lies on BC with \\(AB = 6\\), \\(AC = 9\\), \\(BD = 3\\) and \\(DC = 5\\). Does ray AD bisect \\(\\angle A\\)?",
        steps: [
          "\\(\\dfrac{AB}{AC} = \\dfrac{2}{3}\\) and \\(\\dfrac{BD}{DC} = \\dfrac{3}{5}\\).",
          "\\(\\dfrac{2}{3} \\neq \\dfrac{3}{5}\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle XYZ\\), W lies on YZ. \\(XY = 5\\), \\(XZ = 7.5\\), \\(YW = 4\\), \\(WZ = 6\\). Does ray XW bisect \\(\\angle X\\)?", answer: "Both ratios are \\(\\dfrac{2}{3}\\): yes" },
        { prompt: "In \\(\\triangle PQR\\), M lies on QR with \\(PQ = 9\\), \\(PR = 12\\), \\(QM = 6\\), \\(MR = 8\\). Name the result that shows ray PM bisects \\(\\angle QPR\\).", answer: "\\(\\dfrac{9}{12} = \\dfrac{6}{8}\\), so by the converse of the angle bisector theorem" },
      ],
      pyqExampleId: "66145e11-2dc1-4769-b3ed-ec53bc888a73",
      traps: [
        {
          title: "Ending with the theorem instead of the converse",
          body: "In the median proof the last step proves a line parallel, so its reason is the converse of the basic proportionality theorem.",
        },
        {
          title: "Not saying why the side ratios are equal",
          body: "Write 'M is the midpoint of QR, hence MQ = MR' (or 'AB = AC, given'). That line is what joins the two bisector ratios.",
        },
      ],
    },
  ],
};
