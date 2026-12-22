import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_TR_BPT_NOTE: SubtopicNote = {
  subtopicName: "Basic Proportionality Theorem",
  title: "The Basic Proportionality Theorem and Its Converse",
  oneLineDefinition:
    "A line drawn parallel to one side of a triangle divides the other two sides in the same ratio, and a line that divides two sides in the same ratio is parallel to the third side.",
  whyItMatters:
    "3 questions, one a year. A 2024 MCQ found AE from the ratio of AD to DB and the side AC, a 2025 written answer used the converse to prove a triangle isosceles, and the 2026 paper asked for EC and AC when DE is parallel to BC.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmtr-bpt-lengths",
      name: "Using the theorem to find lengths",
      intuition:
        "A line parallel to the base cuts both slanting sides at the same point of the way down. If it is two fifths of the way down one side, it is two fifths of the way down the other.",
      definition:
        "- **Theorem 6.1 (Thales theorem):** if a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.\n" +
        "- With D on AB, E on AC and \\(DE \\parallel BC\\): \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- Two forms that follow from it: \\(\\dfrac{AD}{AB} = \\dfrac{AE}{AC}\\) and \\(\\dfrac{DB}{AB} = \\dfrac{EC}{AC}\\).\n" +
        "- If \\(AD : DB = m : n\\) and the whole side AC is given, then \\(AE = \\dfrac{m}{m + n} \\times AC\\).\n" +
        "- **Proof idea:** join BE and CD, and draw perpendiculars from D to AC and from E to AB. Triangles ADE and BDE share a height, so their areas are in the ratio AD to DB; in the same way ADE and DEC give AE to EC. Triangles BDE and DEC stand on the same base DE between the same parallels, so their areas are equal, and the two ratios match.",
      formula: {
        label: "Parts and whole sides",
        latex: "DE \\parallel BC \\;\\Rightarrow\\; \\frac{AD}{DB} = \\frac{AE}{EC}, \\quad \\frac{AD}{AB} = \\frac{AE}{AC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), S lies on PQ and T on PR with \\(ST \\parallel QR\\). \\(PS = 2\\) cm, \\(PQ = 7\\) cm and \\(PT = 3\\) cm. Find TR and PR.",
        steps: [
          "\\(SQ = PQ - PS = 7 - 2 = 5\\) cm.",
          "By the Basic Proportionality Theorem, \\(\\dfrac{PS}{SQ} = \\dfrac{PT}{TR}\\), so \\(\\dfrac{2}{5} = \\dfrac{3}{TR}\\).",
          "\\(TR = \\dfrac{3 \\times 5}{2} = 7.5\\) cm.",
          "\\(PR = PT + TR = 3 + 7.5 = 10.5\\) cm.",
        ],
        answer: "\\(TR = 7.5\\) cm and \\(PR = 10.5\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle XYZ\\), \\(LM \\parallel YZ\\) with L on XY and M on XZ, and \\(XL : LY = 2 : 7\\). If \\(XZ = 6.3\\) cm, find XM.",
        steps: [
          "\\(XM : MZ = 2 : 7\\) by the theorem.",
          "XZ is \\(2 + 7 = 9\\) parts, so \\(XM = \\dfrac{2}{9} \\times 6.3\\).",
        ],
        answer: "\\(XM = 1.4\\) cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. \\(AD = 1.5\\) cm, \\(DB = 4.5\\) cm and \\(EC = 6\\) cm. Find AE.", answer: "\\(AE = \\dfrac{1.5 \\times 6}{4.5} = 2\\) cm" },
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. If \\(\\dfrac{AD}{DB} = \\dfrac{1}{3}\\), what fraction of AC is AE?", answer: "\\(\\dfrac{1}{4}\\)" },
        { prompt: "By what other name is the Basic Proportionality Theorem known?", answer: "The Thales theorem" },
      ],
      pyqExampleId: "9e658ff2-b984-474d-8411-56f49747e573",
      traps: [
        {
          title: "A whole side is not a part",
          body: "The question may give a whole side such as AB. Find the part DB = AB minus AD before you use the ratio AD/DB, or compare whole sides on both sides: AD/AB = AE/AC.",
        },
        {
          title: "Parts ratio versus fraction of the side",
          body: "AD : DB = 2 : 7 does not make AD two sevenths of AB. The side has 2 + 7 = 9 parts, so AD is two ninths of AB.",
        },
        {
          title: "Answering only half the question",
          body: "When both EC and AC are asked, find EC first, then add AE to it for AC. Stopping at EC leaves the last mark on the table.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmtr-bpt-reverse",
      name: "The converse and what it proves",
      intuition:
        "If two points cut two sides of a triangle in matching ratios, the line through them cannot tilt: it must run parallel to the third side. Once you have a parallel line, equal corresponding angles come for free.",
      definition:
        "- **Theorem 6.2 (converse):** if a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.\n" +
        "- **To test a line:** work out both part ratios in lowest terms. Equal ratios mean parallel; unequal ratios mean not parallel.\n" +
        "- **Inside a proof:** once the converse gives \\(ST \\parallel QR\\), the sides PQ and PR act as transversals, so \\(\\angle PST = \\angle PQR\\) and \\(\\angle PTS = \\angle PRQ\\) (corresponding angles).\n" +
        "- **Equal angles give equal sides:** in a triangle, the sides opposite equal angles are equal. Two equal base angles make the triangle isosceles.",
      formula: {
        label: "Converse of the theorem",
        latex: "\\frac{PS}{SQ} = \\frac{PT}{TR} \\;\\Rightarrow\\; ST \\parallel QR",
      },
      authoredExample: {
        prompt: "In \\(\\triangle KLM\\), A lies on KL and B on KM. \\(KA = 1.6\\) cm, \\(AL = 2.4\\) cm, \\(KB = 2.2\\) cm and \\(BM = 3.3\\) cm. Is \\(AB \\parallel LM\\)?",
        steps: [
          "\\(\\dfrac{KA}{AL} = \\dfrac{1.6}{2.4} = \\dfrac{2}{3}\\).",
          "\\(\\dfrac{KB}{BM} = \\dfrac{2.2}{3.3} = \\dfrac{2}{3}\\).",
          "The ratios are equal, so by the converse of the Basic Proportionality Theorem, \\(AB \\parallel LM\\).",
        ],
        answer: "Yes, \\(AB \\parallel LM\\)",
      },
      selfCheckExample: {
        prompt: "D and E lie on sides AB and AC of \\(\\triangle ABC\\), with \\(AD = 4\\) cm, \\(AB = 10\\) cm, \\(AE = 5\\) cm and \\(AC = 12\\) cm. Is DE parallel to BC?",
        steps: [
          "\\(DB = 10 - 4 = 6\\) cm and \\(EC = 12 - 5 = 7\\) cm.",
          "\\(\\dfrac{AD}{DB} = \\dfrac{4}{6} = \\dfrac{2}{3}\\), but \\(\\dfrac{AE}{EC} = \\dfrac{5}{7}\\).",
        ],
        answer: "No: the ratios differ, so DE is not parallel to BC",
      },
      practiceSet: [
        { prompt: "State the converse of the Basic Proportionality Theorem.", answer: "If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side" },
        { prompt: "In \\(\\triangle XYZ\\), the angles at Y and Z are equal. Which two sides are equal?", answer: "XZ and XY, the sides opposite the equal angles" },
      ],
      pyqExampleId: "9ecfc552-5163-449a-84c3-89464f11966e",
      traps: [
        {
          title: "Theorem or converse?",
          body: "Given a parallel line and asked for a ratio: use the theorem. Given equal ratios and asked to prove a line parallel: use the converse. Name the right one in brackets.",
        },
        {
          title: "Corresponding, not alternate",
          body: "Angle PST and angle PQR sit on the same side of the transversal PQ, one at each parallel line, so they are corresponding angles. Calling them alternate angles costs the step.",
        },
      ],
    },
  ],
};
