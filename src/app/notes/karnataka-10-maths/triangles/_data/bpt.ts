import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_TR_BPT_NOTE: SubtopicNote = {
  subtopicName: "Basic Proportionality Theorem",
  title: "The Basic Proportionality Theorem: Proof and Lengths",
  oneLineDefinition:
    "A line drawn parallel to one side of a triangle, cutting the other two sides at distinct points, divides those two sides in the same ratio.",
  whyItMatters:
    "5 questions. The four-mark proof of the theorem came in 2024 and again in 2025. A 2023 MCQ asked which ratio is correct when DE is parallel to BC, a 2026 MCQ asked a length in a trapezium cut by a line parallel to its parallel sides, and a 2026 one-mark question asked the third side from the line joining two mid-points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmtr-bpt-proof",
      name: "Proving the theorem",
      intuition:
        "The proof compares areas. Triangles with the same height have areas in the ratio of their bases, and two triangles on the same base between the same parallels have equal areas. Put those two facts together and the ratio of the sides drops out.",
      definition:
        "- **Statement:** if a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.\n" +
        "- **Given:** in \\(\\triangle ABC\\), \\(DE \\parallel BC\\), with D on AB and E on AC.\n" +
        "- **To prove:** \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- **Construction:** join BE and CD; draw \\(DM \\perp AC\\) and \\(EN \\perp AB\\).\n" +
        "- **Step 1:** \\(\\text{ar}(ADE) = \\dfrac{1}{2} \\times AD \\times EN\\) and \\(\\text{ar}(BDE) = \\dfrac{1}{2} \\times DB \\times EN\\), so \\(\\dfrac{\\text{ar}(ADE)}{\\text{ar}(BDE)} = \\dfrac{AD}{DB}\\).\n" +
        "- **Step 2:** with height DM, \\(\\dfrac{\\text{ar}(ADE)}{\\text{ar}(DEC)} = \\dfrac{AE}{EC}\\).\n" +
        "- **Step 3:** \\(\\triangle BDE\\) and \\(\\triangle DEC\\) are on the same base DE and between the same parallels DE and BC, so \\(\\text{ar}(BDE) = \\text{ar}(DEC)\\).\n" +
        "- **Conclusion:** the two ratios in Steps 1 and 2 have the same denominator area, so \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- **Converse:** if a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.",
      formula: {
        label: "Basic Proportionality Theorem (Thales theorem)",
        latex: "DE \\parallel BC \\;\\Rightarrow\\; \\dfrac{AD}{DB} = \\dfrac{AE}{EC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), S lies on PQ and T on PR with \\(ST \\parallel QR\\). Prove that \\(\\dfrac{PS}{PQ} = \\dfrac{PT}{PR}\\).",
        steps: [
          "By the Basic Proportionality Theorem, \\(\\dfrac{PS}{SQ} = \\dfrac{PT}{TR}\\).",
          "Turn both sides upside down: \\(\\dfrac{SQ}{PS} = \\dfrac{TR}{PT}\\).",
          "Add 1 to both sides: \\(\\dfrac{SQ + PS}{PS} = \\dfrac{TR + PT}{PT}\\), that is \\(\\dfrac{PQ}{PS} = \\dfrac{PR}{PT}\\).",
          "Turn both sides upside down again.",
        ],
        answer: "\\(\\dfrac{PS}{PQ} = \\dfrac{PT}{PR}\\)",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle XYZ\\), L lies on XY and M on XZ. \\(XL = 3\\) cm, \\(LY = 4.5\\) cm, \\(XM = 4\\) cm and \\(MZ = 6\\) cm. Is \\(LM \\parallel YZ\\)?",
        steps: [
          "\\(\\dfrac{XL}{LY} = \\dfrac{3}{4.5} = \\dfrac{2}{3}\\) and \\(\\dfrac{XM}{MZ} = \\dfrac{4}{6} = \\dfrac{2}{3}\\).",
          "The two sides are divided in the same ratio.",
        ],
        answer: "Yes. By the converse of the Basic Proportionality Theorem, \\(LM \\parallel YZ\\).",
      },
      practiceSet: [
        { prompt: "By what other name is the Basic Proportionality Theorem known?", answer: "The Thales theorem" },
        { prompt: "In the proof of the Basic Proportionality Theorem for \\(\\triangle ABC\\) with \\(DE \\parallel BC\\), which two triangles have equal areas, and why?", answer: "\\(\\triangle BDE\\) and \\(\\triangle DEC\\): they are on the same base DE and between the same parallels DE and BC." },
      ],
      pyqExampleId: "f272baa9-f977-4a49-ad26-27a6906917a3",
      traps: [
        {
          title: "No construction written",
          body: "The proof needs BE and CD joined and the two perpendiculars DM and EN drawn. Write the construction as its own line; without it the area steps make no sense and lose marks.",
        },
        {
          title: "The wrong height in an area",
          body: "For \\(\\triangle ADE\\) and \\(\\triangle BDE\\) the bases AD and DB lie on AB, so the height is EN, the perpendicular from E to AB. Using DM there breaks the proof.",
        },
        {
          title: "Equal areas with no reason",
          body: "Always say why \\(\\text{ar}(BDE) = \\text{ar}(DEC)\\): same base DE, between the same parallels DE and BC. That reason is the heart of the proof.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmtr-bpt-lengths",
      name: "Finding a length with parallel lines",
      intuition:
        "Once a line is parallel to a side, the two cut sides behave alike: if one is split 2 to 3, so is the other. Write the matching ratio, put in the lengths you know, and cross-multiply.",
      definition:
        "- With \\(DE \\parallel BC\\) in \\(\\triangle ABC\\), these ratios are all true: \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\), \\(\\dfrac{AD}{AB} = \\dfrac{AE}{AC}\\) and \\(\\dfrac{DB}{AB} = \\dfrac{EC}{AC}\\).\n" +
        "- Keep the same kind on both sides: piece over piece, or piece over whole side.\n" +
        "- **Trapezium:** in trapezium ABCD with \\(AB \\parallel DC\\), a line EF parallel to AB, with E on AD and F on BC, gives \\(\\dfrac{AE}{ED} = \\dfrac{BF}{FC}\\).\n" +
        "- Read the last line of the question: it may want a piece, or the whole side made of two pieces.",
      formula: {
        label: "Pieces and whole sides",
        latex: "\\dfrac{AD}{DB} = \\dfrac{AE}{EC} \\quad \\text{and} \\quad \\dfrac{AD}{AB} = \\dfrac{AE}{AC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), D lies on AB and E on AC with \\(DE \\parallel BC\\). \\(AD = 2.4\\) cm, \\(DB = 3.6\\) cm and \\(AE = 2\\) cm. Find EC.",
        steps: [
          "By the Basic Proportionality Theorem, \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).",
          "\\(\\dfrac{2.4}{3.6} = \\dfrac{2}{EC}\\).",
          "\\(EC = \\dfrac{2 \\times 3.6}{2.4} = 3\\).",
        ],
        answer: "\\(EC = 3\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle PQR\\), S lies on PQ and T on PR with \\(ST \\parallel QR\\). \\(PS = 4\\) cm, \\(PQ = 10\\) cm and \\(PR = 7.5\\) cm. Find PT.",
        steps: [
          "\\(\\dfrac{PS}{PQ} = \\dfrac{PT}{PR}\\) (piece over whole on both sides).",
          "\\(\\dfrac{4}{10} = \\dfrac{PT}{7.5}\\), so \\(PT = 0.4 \\times 7.5\\).",
        ],
        answer: "\\(PT = 3\\) cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. If \\(AD = x\\), \\(DB = x + 2\\), \\(AE = 3\\) and \\(EC = 4\\), find \\(x\\).", answer: "\\(4x = 3(x + 2)\\), so \\(x = 6\\)" },
        { prompt: "In \\(\\triangle ABC\\) with \\(DE \\parallel BC\\), D on AB and E on AC, which ratio is equal to \\(\\dfrac{AD}{AB}\\)?", answer: "\\(\\dfrac{AE}{AC}\\)" },
      ],
      pyqExampleId: "7d9b54a8-6955-4a24-b2bc-db8cbc97d39f",
      traps: [
        {
          title: "A piece on one side, a whole on the other",
          body: "\\(\\dfrac{AD}{AB} = \\dfrac{AE}{EC}\\) is wrong: AB is a whole side but EC is only a piece. This mixed ratio is the usual wrong choice in the MCQ.",
        },
        {
          title: "Giving a piece when the whole side is asked",
          body: "If the question asks for AD and you have found AP, add the other piece: \\(AD = AP + PD\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmtr-midpoint",
      name: "The line joining two mid-points",
      intuition:
        "Join the mid-points of two sides of a triangle. That line cuts both sides in the ratio 1 to 1, so it is parallel to the third side, and it is exactly half as long.",
      definition:
        "- **Mid-point theorem** (from Class IX, recalled in this chapter): the line segment joining the mid-points of two sides of a triangle is parallel to the third side and half of it.\n" +
        "- In \\(\\triangle ABC\\) with D the mid-point of AB and E the mid-point of AC: \\(DE \\parallel BC\\) and \\(DE = \\dfrac{1}{2}BC\\).\n" +
        "- **Converse:** a line drawn through the mid-point of one side of a triangle, parallel to another side, bisects the third side. This follows from the Basic Proportionality Theorem.",
      formula: {
        label: "Mid-point theorem",
        latex: "DE \\parallel BC, \\qquad DE = \\dfrac{1}{2} BC",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), X and Y are the mid-points of PQ and PR. If \\(QR = 11\\) cm, find XY.",
        steps: [
          "XY joins the mid-points of two sides, so it is half of the third side QR.",
          "\\(XY = \\dfrac{1}{2} \\times 11\\).",
        ],
        answer: "\\(XY = 5.5\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(AB = 9\\) cm, \\(AC = 10\\) cm and \\(BC = 12\\) cm. D and E are the mid-points of AB and AC. Find the perimeter of \\(\\triangle ADE\\).",
        steps: [
          "\\(AD = 4.5\\) cm and \\(AE = 5\\) cm (half of each side).",
          "\\(DE = \\dfrac{1}{2} \\times 12 = 6\\) cm by the mid-point theorem.",
          "Perimeter \\(= 4.5 + 5 + 6\\).",
        ],
        answer: "15.5 cm",
      },
      practiceSet: [
        { prompt: "A triangle has sides of 5 cm, 8 cm and 11 cm. The mid-points of its sides are joined. Find the perimeter of the new triangle.", answer: "12 cm (half of 24 cm)" },
        { prompt: "In \\(\\triangle ABC\\), a line through the mid-point of AB parallel to BC meets AC at E. If \\(AC = 9\\) cm, find AE.", answer: "4.5 cm" },
      ],
      pyqExampleId: "ac33d4c2-97da-4bfb-bdf5-1b559c192d97",
      traps: [
        {
          title: "Halving instead of doubling",
          body: "The mid-point segment is half the third side. If the segment is given and the side is asked, multiply by 2; if the side is given, divide by 2.",
        },
        {
          title: "Choosing the wrong third side",
          body: "The segment joining the mid-points of AB and AC is parallel to BC, the one side it does not touch. Match it to that side only.",
        },
      ],
    },
  ],
};
