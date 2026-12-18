import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_TR_BPT_NOTE: SubtopicNote = {
  subtopicName: "Basic Proportionality Theorem",
  title: "The Basic Proportionality Theorem (Thales)",
  oneLineDefinition:
    "A line drawn parallel to one side of a triangle divides the other two sides in the same ratio; the converse says a line dividing two sides in the same ratio is parallel to the third.",
  whyItMatters:
    "13 questions. Seven are MCQs that find a length from a line parallel to the base. The written ones prove the theorem itself, the mid-point result, a trapezium result, or a figure with two pairs of parallel lines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmtr-bpt",
      name: "The theorem, its proof and its uses",
      intuition:
        "Slide a line across a triangle keeping it parallel to the base. It always cuts the two sides at the same fraction of the way down, so the pieces on the two sides keep the same ratio.",
      definition:
        "- **BPT:** in \\(\\triangle ABC\\), if \\(DE \\parallel BC\\) with D on AB and E on AC, then \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- **Proof idea:** join BE and CD. \\(\\triangle ADE\\) and \\(\\triangle BDE\\) have the same height, so their areas are in the ratio \\(AD : DB\\); likewise \\(\\triangle ADE\\) and \\(\\triangle DEC\\) give \\(AE : EC\\). \\(\\triangle BDE\\) and \\(\\triangle DEC\\) are on the same base DE between the same parallels, so they have equal areas, and the two ratios are equal.\n" +
        "- **Converse:** if \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\), then \\(DE \\parallel BC\\).\n" +
        "- **Mid-point result:** a line through the mid-point of one side, parallel to another, bisects the third side.\n" +
        "- **Two parallels in one figure:** apply BPT in each triangle and equate the ratio they share.",
      formula: {
        label: "Basic Proportionality Theorem",
        latex: "DE \\parallel BC \\;\\Rightarrow\\; \\frac{AD}{DB} = \\frac{AE}{EC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle PQR\\), S and T lie on PQ and PR with \\(ST \\parallel QR\\). Prove that \\(\\dfrac{PS}{PQ} = \\dfrac{PT}{PR}\\).",
        steps: [
          "By BPT, \\(\\dfrac{PS}{SQ} = \\dfrac{PT}{TR}\\), so \\(\\dfrac{SQ}{PS} = \\dfrac{TR}{PT}\\).",
          "Add 1 to both sides: \\(\\dfrac{PS + SQ}{PS} = \\dfrac{PT + TR}{PT}\\), that is \\(\\dfrac{PQ}{PS} = \\dfrac{PR}{PT}\\).",
          "Invert both sides.",
        ],
        answer: "\\(\\dfrac{PS}{PQ} = \\dfrac{PT}{PR}\\), as required",
      },
      practiceSet: [
        { prompt: "State the converse of the Basic Proportionality Theorem.", answer: "A line dividing two sides of a triangle in the same ratio is parallel to the third side" },
        { prompt: "In \\(\\triangle ABC\\), D and E lie on AB and AC with \\(AD = 3\\), \\(DB = 4\\), \\(AE = 4.5\\), \\(EC = 6\\). Is \\(DE \\parallel BC\\)?", answer: "Yes: \\(\\dfrac{3}{4} = \\dfrac{4.5}{6}\\)" },
      ],
      pyqExampleId: "97782dcd-46dd-47fb-adcd-2760fcc35576",
      traps: [
        {
          title: "No construction in the proof",
          body: "The area proof needs BE and CD joined and the heights drawn. State the construction before you start; it carries marks.",
        },
        {
          title: "Wrong triangle for the parallel",
          body: "BPT applies in the triangle whose base the line is parallel to. With DF ∥ AE, work in the triangle that has AE as a side, not the big one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmtr-bpt-numericals",
      name: "Finding a length with BPT",
      intuition:
        "Set up one proportion with three known lengths and one unknown, then cross-multiply. Choose part-to-part ratios for the sides and whole-side ratios when the parallel segment itself (DE against BC) is involved.",
      definition:
        "- **Pieces of the sides:** \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- **Whole sides:** \\(\\dfrac{AD}{AB} = \\dfrac{AE}{AC}\\).\n" +
        "- **The parallel segment:** \\(\\triangle ADE \\sim \\triangle ABC\\), so \\(\\dfrac{DE}{BC} = \\dfrac{AD}{AB}\\), using the **whole** side AB = AD + DB.\n" +
        "- If \\(DE : BC = 1 : 3\\), then \\(AD : AB = 1 : 3\\) and \\(AD : DB = 1 : 2\\).",
      formula: {
        label: "The parallel segment uses whole sides",
        latex: "\\frac{DE}{BC} = \\frac{AD}{AB} = \\frac{AD}{AD + DB}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with \\(AD = 2\\) cm, \\(DB = 3\\) cm and \\(DE = 2.4\\) cm. Find BC.",
        steps: [
          "\\(AB = 2 + 3 = 5\\) cm.",
          "\\(\\dfrac{DE}{BC} = \\dfrac{AD}{AB}\\): \\(\\dfrac{2.4}{BC} = \\dfrac{2}{5}\\).",
          "\\(BC = \\dfrac{2.4 \\times 5}{2}\\).",
        ],
        answer: "6 cm",
      },
      practiceSet: [
        { prompt: "\\(DE \\parallel BC\\), \\(AD = 1.5\\), \\(DB = 3\\), \\(AE = 1\\). Find EC.", answer: "2" },
        { prompt: "\\(DE \\parallel BC\\) and \\(DE : BC = 2 : 5\\). Find \\(AD : DB\\).", answer: "\\(2 : 3\\)" },
        { prompt: "\\(DE \\parallel BC\\), \\(AD = 4\\), \\(AB = 10\\), \\(AC = 15\\). Find AE.", answer: "6" },
      ],
      pyqExampleId: "a956ada6-058c-4b1e-ad18-7071a893bdf3",
      traps: [
        {
          title: "DE against BC with the pieces",
          body: "DE/BC equals AD/AB, not AD/DB. The parallel segment compares with the whole side, so add the two pieces first.",
        },
      ],
    },
  ],
};
