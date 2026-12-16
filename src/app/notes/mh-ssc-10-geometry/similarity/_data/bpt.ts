import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_SI_BPT_NOTE: SubtopicNote = {
  subtopicName: "Basic Proportionality Theorem",
  title: "The Basic Proportionality Theorem, its Converse and Three Parallel Lines",
  oneLineDefinition:
    "A line parallel to a side of a triangle that cuts the other two sides divides them in the same ratio; a line that divides two sides in the same ratio is parallel to the third side.",
  whyItMatters:
    "26 questions, seventeen of them from board papers, set in every board year from 2019 to 2026 and in 2017. Activities that join the angle bisector property with the basic proportionality theorem came in 2019, 2024 and 2026, three parallel lines and their transversals in 2023 and 2024, and the proof of the theorem itself in 2024. Several board questions on the angle bisector property also sit on this page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgsi-bpt",
      name: "The basic proportionality theorem",
      intuition:
        "Slide a line across a triangle keeping it parallel to the base. It cuts both slanting sides at the same fraction of the way down, so the pieces on the two sides are in the same ratio.",
      definition:
        "- **Theorem:** if a line parallel to a side of a triangle intersects the remaining sides in two distinct points, then the line divides the sides in the same proportion.\n" +
        "- In \\(\\triangle ABC\\), line \\(l \\parallel\\) side BC cuts AB at P and AC at Q: \\(\\dfrac{AP}{PB} = \\dfrac{AQ}{QC}\\).\n" +
        "- **Proof outline** (construction: draw seg PC and seg BQ):\n" +
        "- \\(\\triangle APQ\\) and \\(\\triangle PQB\\) have equal heights (common vertex Q, bases on AB), so \\(\\dfrac{A(\\triangle APQ)}{A(\\triangle PQB)} = \\dfrac{AP}{PB}\\) ... (I).\n" +
        "- \\(\\triangle APQ\\) and \\(\\triangle PQC\\) have equal heights (common vertex P, bases on AC), so \\(\\dfrac{A(\\triangle APQ)}{A(\\triangle PQC)} = \\dfrac{AQ}{QC}\\) ... (II).\n" +
        "- \\(\\triangle PQB\\) and \\(\\triangle PQC\\) have the common base PQ and \\(PQ \\parallel BC\\), so their heights are equal and \\(A(\\triangle PQB) = A(\\triangle PQC)\\) ... (III).\n" +
        "- From (I), (II) and (III): \\(\\dfrac{AP}{PB} = \\dfrac{AQ}{QC}\\).\n" +
        "- The theorem compares the **pieces of the two sides**. For the parallel segment itself (such as \\(\\dfrac{XY}{AC}\\)) use similar triangles.",
      formula: {
        label: "Basic proportionality theorem",
        latex: "PQ \\parallel BC \\;\\Rightarrow\\; \\frac{AP}{PB} = \\frac{AQ}{QC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), seg \\(DE \\parallel\\) side BC with D on AB and E on AC. If \\(AD = 6\\), \\(DB = 9\\) and \\(AE = 4\\), find EC.",
        steps: [
          "\\(DE \\parallel BC\\), so \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\) .......... basic proportionality theorem",
          "\\(\\dfrac{6}{9} = \\dfrac{4}{EC}\\)",
          "\\(EC = \\dfrac{4 \\times 9}{6} = 6\\)",
        ],
        answer: "EC = 6",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), seg \\(ST \\parallel\\) side QR with S on PQ and T on PR. If \\(PS = 3\\), \\(SQ = 6\\) and \\(PR = 7.5\\), find PT.",
        steps: [
          "Let \\(PT = x\\); then \\(TR = 7.5 - x\\).",
          "\\(\\dfrac{PS}{SQ} = \\dfrac{PT}{TR}\\), so \\(\\dfrac{3}{6} = \\dfrac{x}{7.5 - x}\\).",
          "\\(2x = 7.5 - x\\), so \\(3x = 7.5\\) and \\(x = 2.5\\).",
        ],
        answer: "PT = 2.5",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. \\(AD = 2.4\\), \\(DB = 3.6\\), \\(AE = 2\\). Find EC.", answer: "\\(EC = \\dfrac{2 \\times 3.6}{2.4} = 3\\)" },
        { prompt: "In \\(\\triangle LMN\\), seg \\(XY \\parallel\\) side MN with X on LM and Y on LN. \\(LX = 4\\), \\(XM = 5\\), \\(YN = 7.5\\). Find LY.", answer: "\\(\\dfrac{4}{5} = \\dfrac{LY}{7.5}\\), so \\(LY = 6\\)" },
        { prompt: "In \\(\\triangle ABC\\), P lies on AB and Q on AC, and \\(\\angle APQ \\cong \\angle ABC\\). Why is \\(\\dfrac{AP}{PB} = \\dfrac{AQ}{QC}\\)?", answer: "They are corresponding angles, so \\(PQ \\parallel BC\\); then the basic proportionality theorem gives the ratio" },
      ],
      pyqExampleId: "feab79be-57d2-42de-a6fa-925979b12db0",
      traps: [
        {
          title: "Mixing a piece with a whole side",
          body: "The theorem gives \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\) (piece over piece). Writing \\(\\dfrac{AD}{AB} = \\dfrac{AE}{EC}\\) puts a whole side against a piece and gives a wrong length.",
        },
        {
          title: "Using the theorem for the parallel segment",
          body: "For \\(XY \\parallel AC\\) with \\(2AX = 3BX\\), the theorem does not give \\(\\dfrac{XY}{AC}\\). Use \\(\\triangle BXY \\sim \\triangle BAC\\) (AA test) and \\(\\dfrac{BX}{BA} = \\dfrac{2}{5}\\) (board 2022 and 2026).",
        },
        {
          title: "The exterior angle bisector proof",
          body: "Board 2017 asked to prove \\(\\dfrac{BD}{CD} = \\dfrac{AB}{AC}\\) when AD bisects the exterior angle at A. The present book does not cover the exterior bisector, so give it less time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-bpt-converse",
      name: "The converse: proving a line parallel",
      intuition:
        "Run the theorem backwards. If a line cuts two sides of a triangle in the same ratio, it must be parallel to the third side.",
      definition:
        "- **Converse of the basic proportionality theorem:** if a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.\n" +
        "- To **test** a line: find the missing pieces by subtracting, work out both ratios, and compare.\n" +
        "- Equal ratios: the line **is** parallel to the third side. Unequal ratios: it is not.\n" +
        "- **Chained proofs:** get two ratios from the theorem in two triangles that share a piece, make them equal through the shared ratio, then use the converse in a third triangle.\n" +
        "- Example: X inside \\(\\triangle DEF\\), \\(PQ \\parallel DE\\) and \\(QR \\parallel EF\\) give \\(\\dfrac{XP}{PD} = \\dfrac{XQ}{QE} = \\dfrac{XR}{RF}\\), so in \\(\\triangle XDF\\), seg \\(PR \\parallel\\) seg DF.",
      formula: {
        label: "Converse",
        latex: "\\frac{AP}{PB} = \\frac{AQ}{QC} \\;\\Rightarrow\\; PQ \\parallel BC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), M lies on side PQ and N on side PR. \\(PM = 4\\), \\(MQ = 6\\), \\(PN = 5\\) and \\(NR = 7.5\\). Is seg MN parallel to side QR?",
        steps: [
          "\\(\\dfrac{PM}{MQ} = \\dfrac{4}{6} = \\dfrac{2}{3}\\)",
          "\\(\\dfrac{PN}{NR} = \\dfrac{5}{7.5} = \\dfrac{2}{3}\\)",
          "The ratios are equal, so seg \\(MN \\parallel\\) side QR .......... converse of basic proportionality theorem",
        ],
        answer: "Yes, MN is parallel to QR",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), D lies on AB and E on AC with \\(AD = 3\\), \\(DB = 5\\), \\(AE = 4\\) and \\(EC = 6\\). Is DE parallel to BC?",
        steps: [
          "\\(\\dfrac{AD}{DB} = \\dfrac{3}{5}\\) and \\(\\dfrac{AE}{EC} = \\dfrac{4}{6} = \\dfrac{2}{3}\\).",
          "\\(\\dfrac{3}{5} \\neq \\dfrac{2}{3}\\).",
        ],
        answer: "No, DE is not parallel to BC",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle XYZ\\), A lies on XY and B on XZ. \\(XY = 12\\), \\(XA = 4\\), \\(XZ = 9\\), \\(XB = 3\\). Is AB parallel to YZ?", answer: "\\(\\dfrac{XA}{AY} = \\dfrac{4}{8}\\) and \\(\\dfrac{XB}{BZ} = \\dfrac{3}{6}\\), both \\(\\dfrac{1}{2}\\): yes" },
        { prompt: "In \\(\\triangle LMN\\), P lies on LM and Q on LN with \\(LP = 2\\), \\(PM = 3\\), \\(LQ = 4\\), \\(QN = 5\\). Is PQ parallel to MN?", answer: "\\(\\dfrac{2}{3} \\neq \\dfrac{4}{5}\\): no" },
      ],
      pyqExampleId: "2666c021-564d-4837-8f25-edb6151601fb",
      traps: [
        {
          title: "Quoting the theorem instead of the converse",
          body: "When the ratios are known and the parallel line is what you prove, the reason is the converse of the basic proportionality theorem.",
        },
        {
          title: "Naming the wrong third side",
          body: "In the point-inside-the-triangle proof the equal ratios divide sides XD and XF, so the conclusion is seg \\(PR \\parallel\\) seg DF. The book's activity prints DE by mistake; write DF.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-three-parallel",
      name: "Three parallel lines and their transversals",
      intuition:
        "Parallel lines cut every slanting line into pieces of the same proportions, like the rungs of a ladder seen at an angle.",
      definition:
        "- **Property:** the ratio of the intercepts made on a transversal by three parallel lines is equal to the ratio of the corresponding intercepts made on any other transversal by the same parallel lines.\n" +
        "- Lines \\(l \\parallel m \\parallel n\\) cut transversal \\(t_1\\) at A, B, C and \\(t_2\\) at P, Q, R: \\(\\dfrac{AB}{BC} = \\dfrac{PQ}{QR}\\).\n" +
        "- **Proof outline:** draw seg PC, meeting line m at D. In \\(\\triangle ACP\\), \\(BD \\parallel AP\\), so \\(\\dfrac{AB}{BC} = \\dfrac{PD}{DC}\\) ... (I). In \\(\\triangle CPR\\), \\(DQ \\parallel CR\\), so \\(\\dfrac{PD}{DC} = \\dfrac{PQ}{QR}\\) ... (II). From (I) and (II) the result follows.\n" +
        "- In a **trapezium** with \\(AB \\parallel PQ \\parallel DC\\), the two non-parallel sides are the transversals: \\(\\dfrac{AP}{PD} = \\dfrac{BQ}{QC}\\).\n" +
        "- Lines **perpendicular** to one line are parallel to each other, so the property applies to them too.",
      formula: {
        label: "Three parallel lines",
        latex: "\\frac{AB}{BC} = \\frac{PQ}{QR}",
      },
      authoredExample: {
        prompt: "Line \\(l \\parallel\\) line \\(m \\parallel\\) line \\(n\\). Transversal \\(t_1\\) cuts them at A, B, C and transversal \\(t_2\\) at P, Q, R. If \\(AB = 4\\), \\(BC = 10\\) and \\(PQ = 3\\), find QR.",
        steps: [
          "\\(\\dfrac{AB}{BC} = \\dfrac{PQ}{QR}\\) .......... property of three parallel lines and their transversals",
          "\\(\\dfrac{4}{10} = \\dfrac{3}{QR}\\)",
          "\\(QR = \\dfrac{3 \\times 10}{4} = 7.5\\)",
        ],
        answer: "QR = 7.5",
      },
      selfCheckExample: {
        prompt: "In trapezium ABCD, side \\(AB \\parallel\\) side \\(PQ \\parallel\\) side DC, with P on AD and Q on BC. If \\(AP = 10\\), \\(PD = 14\\) and \\(BQ = 15\\), find QC.",
        steps: [
          "\\(\\dfrac{AP}{PD} = \\dfrac{BQ}{QC}\\), so \\(\\dfrac{10}{14} = \\dfrac{15}{QC}\\).",
          "\\(QC = \\dfrac{15 \\times 14}{10} = 21\\)",
        ],
        answer: "QC = 21",
      },
      practiceSet: [
        { prompt: "Three parallel lines make intercepts 3 and 5 on one transversal, and \\(x\\) and 7.5 on another. Find \\(x\\).", answer: "\\(\\dfrac{3}{5} = \\dfrac{x}{7.5}\\), so \\(x = 4.5\\)" },
        { prompt: "\\(AB \\parallel CD \\parallel EF\\), with A, C, E on one transversal and B, D, F on the other. \\(AC = 5\\), \\(CE = 10\\) and \\(BF = 21\\). Find BD and DF.", answer: "\\(BD : DF = 1 : 2\\), so \\(BD = 7\\) and \\(DF = 14\\)" },
      ],
      pyqExampleId: "117bca7f-3a0e-451f-892b-485e03216b91",
      traps: [
        {
          title: "Pairing intercepts across the wrong lines",
          body: "Each intercept on one transversal pairs with the piece between the same two parallel lines on the other. Mark which two lines bound each piece before writing the ratio.",
        },
        {
          title: "Stopping at the part when the whole is asked",
          body: "If the question asks for AE with A, C, E in order, find CE first and then add: \\(AE = AC + CE\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgsi-bpt-bisector",
      name: "Joining the angle bisector property with the theorem",
      intuition:
        "An angle bisector gives one ratio and a parallel line gives another. When both ratios share a piece, set them equal and the proof is done.",
      definition:
        "- **Angle bisector property:** in \\(\\triangle ABC\\), if ray BD bisects \\(\\angle ABC\\) with D on AC, then \\(\\dfrac{AB}{BC} = \\dfrac{AD}{DC}\\).\n" +
        "- **Activity shape:** ray BD bisects \\(\\angle ABC\\) (A-D-C) and seg \\(DE \\parallel\\) side BC (A-E-B). Prove \\(\\dfrac{AB}{BC} = \\dfrac{AE}{EB}\\).\n" +
        "- \\(\\dfrac{AB}{BC} = \\dfrac{AD}{DC}\\) ... (I) angle bisector property.\n" +
        "- \\(\\dfrac{AE}{EB} = \\dfrac{AD}{DC}\\) ... (II) basic proportionality theorem.\n" +
        "- From (I) and (II): \\(\\dfrac{AB}{BC} = \\dfrac{AE}{EB}\\).\n" +
        "- Write the **reason** after every ratio: each one is a box in the activity.",
      formula: {
        label: "Two ratios, one shared piece",
        latex: "\\frac{AB}{BC} = \\frac{AD}{DC} = \\frac{AE}{EB}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), ray QS bisects \\(\\angle PQR\\) with S on PR, and seg \\(ST \\parallel\\) side QR with T on PQ. Prove that \\(\\dfrac{PQ}{QR} = \\dfrac{PT}{TQ}\\).",
        steps: [
          "In \\(\\triangle PQR\\), ray QS bisects \\(\\angle Q\\), so \\(\\dfrac{PQ}{QR} = \\dfrac{PS}{SR}\\) ... (I) angle bisector property.",
          "In \\(\\triangle PQR\\), \\(ST \\parallel QR\\), so \\(\\dfrac{PT}{TQ} = \\dfrac{PS}{SR}\\) ... (II) basic proportionality theorem.",
          "From (I) and (II), \\(\\dfrac{PQ}{QR} = \\dfrac{PT}{TQ}\\).",
        ],
        answer: "Proved, using the shared ratio PS/SR",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), ray BD bisects \\(\\angle ABC\\) with D on AC, and seg \\(DE \\parallel\\) side BC with E on AB. If \\(AB = 9\\), \\(BC = 6\\) and \\(AE = 4.5\\), find EB.",
        steps: [
          "\\(\\dfrac{AB}{BC} = \\dfrac{AE}{EB}\\), joining the two ratios through \\(\\dfrac{AD}{DC}\\).",
          "\\(\\dfrac{9}{6} = \\dfrac{4.5}{EB}\\), so \\(EB = \\dfrac{4.5 \\times 6}{9} = 3\\).",
        ],
        answer: "EB = 3",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle MNP\\), seg NQ bisects \\(\\angle N\\) with Q on MP. \\(MN = 8\\), \\(NP = 12\\), \\(MQ = 4\\). Find QP.", answer: "\\(\\dfrac{8}{12} = \\dfrac{4}{QP}\\), so \\(QP = 6\\)" },
        { prompt: "In \\(\\triangle ABC\\), ray AD bisects \\(\\angle A\\) with D on BC. \\(AB = 6\\), \\(AC = 9\\), \\(BC = 10\\). Find BD.", answer: "\\(BD : DC = 2 : 3\\), so \\(BD = 4\\)" },
      ],
      pyqExampleId: "bfd69f38-8c4e-4be5-a577-b82284128e22",
      traps: [
        {
          title: "Pairing a side with the wrong segment",
          body: "In the bisector ratio each side goes with the segment it touches: \\(\\dfrac{PR}{QR} = \\dfrac{PS}{SQ}\\), because PR and PS both meet at P.",
        },
        {
          title: "Leaving the reasons blank",
          body: "An activity awards marks for the reasons too: 'angle bisector property' for (I) and 'basic proportionality theorem' for (II).",
        },
      ],
    },
  ],
};
