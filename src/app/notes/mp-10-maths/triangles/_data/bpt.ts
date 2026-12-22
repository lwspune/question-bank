import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_TR_BPT_NOTE: SubtopicNote = {
  subtopicName: "Basic Proportionality Theorem",
  title: "The Basic Proportionality Theorem and Its Converse",
  oneLineDefinition:
    "A line parallel to one side of a triangle cuts the other two sides in the same ratio, and a line that cuts two sides in the same ratio is parallel to the third side.",
  whyItMatters:
    "7 questions. The board asked for the statement of the theorem in 2023, 2024 and 2025, a length from DE parallel to BC in 2023 and 2026, a check that EF is parallel to QR by the converse in 2024, and a 2024 MCQ on the dates of Thales.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmtr-bpt-statement",
      name: "The theorem in words",
      intuition:
        "Draw a line across a triangle, parallel to its base. Wherever you draw it, it cuts both slanting sides at the same fraction of their length. So the two pieces on one side have the same ratio as the two pieces on the other.",
      definition:
        "- **Statement (learn it word for word):** if a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.\n" +
        "- In \\(\\triangle ABC\\) with \\(DE \\parallel BC\\), D on AB and E on AC: \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- It is also called the **Thales theorem**, after the Greek mathematician Thales (640 to 546 B.C.).\n" +
        "- **Proof outline:** join BE and CD, draw \\(DM \\perp AC\\) and \\(EN \\perp AB\\).\n" +
        "- \\(\\dfrac{ar(ADE)}{ar(BDE)} = \\dfrac{AD}{DB}\\) and \\(\\dfrac{ar(ADE)}{ar(DEC)} = \\dfrac{AE}{EC}\\).\n" +
        "- \\(\\triangle BDE\\) and \\(\\triangle DEC\\) are on the same base DE and between the same parallels BC and DE, so \\(ar(BDE) = ar(DEC)\\), and the two ratios are equal.",
      formula: {
        label: "Basic Proportionality Theorem",
        latex: "DE \\parallel BC \\;\\Rightarrow\\; \\frac{AD}{DB} = \\frac{AE}{EC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle LMN\\), X lies on LM and Y on LN with \\(XY \\parallel MN\\). If \\(LX : XM = 2 : 3\\), find \\(LY : YN\\) and \\(LY : LN\\).",
        steps: [
          "By the Basic Proportionality Theorem, \\(\\dfrac{LY}{YN} = \\dfrac{LX}{XM} = \\dfrac{2}{3}\\).",
          "So LY is 2 parts and YN is 3 parts, and LN is \\(2 + 3 = 5\\) parts.",
          "\\(LY : LN = 2 : 5\\).",
        ],
        answer: "\\(LY : YN = 2 : 3\\) and \\(LY : LN = 2 : 5\\)",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC, and \\(AD : DB = 5 : 4\\). Find \\(AE : AC\\).",
        steps: [
          "\\(AE : EC = 5 : 4\\) by the theorem.",
          "AC is \\(5 + 4 = 9\\) parts.",
        ],
        answer: "\\(5 : 9\\)",
      },
      practiceSet: [
        { prompt: "By what other name is the Basic Proportionality Theorem known?", answer: "The Thales theorem" },
        { prompt: "Fill in the blank: The Greek mathematician Thales lived from 640 to ________ B.C.", answer: "546" },
        { prompt: "In \\(\\triangle PQR\\), \\(ST \\parallel QR\\) with S on PQ and T on PR. Write the ratio that equals \\(\\dfrac{PS}{SQ}\\).", answer: "\\(\\dfrac{PT}{TR}\\)" },
      ],
      pyqExampleId: "28b32d93-b552-4041-8382-c763e1e3efb0",
      traps: [
        {
          title: "Dropping the condition",
          body: "The statement must say the line is parallel to one side and cuts the other two sides in distinct points. 'A line divides the sides in the same ratio' alone does not earn the mark.",
        },
        {
          title: "Dates from another era",
          body: "Thales lived from 640 to 546 B.C. The option 1777 to 1855 belongs to Gauss, who lived in the A.D. years, so pick the B.C. dates of Thales.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmtr-bpt-converse",
      name: "The converse: proving a line parallel",
      intuition:
        "Run the theorem backwards. If the cuts on two sides keep the same ratio, the line joining them has to run parallel to the third side.",
      definition:
        "- **Converse (Theorem 6.2):** if a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.\n" +
        "- To test \\(EF \\parallel QR\\) with E on PQ and F on PR: work out \\(\\dfrac{PE}{EQ}\\) and \\(\\dfrac{PF}{FR}\\) as fractions in lowest terms.\n" +
        "- Equal ratios: write 'by the converse of the Basic Proportionality Theorem, the line is parallel'.\n" +
        "- Unequal ratios: the line is not parallel.",
      formula: {
        label: "Converse of the theorem",
        latex: "\\frac{AD}{DB} = \\frac{AE}{EC} \\;\\Rightarrow\\; DE \\parallel BC",
      },
      authoredExample: {
        prompt: "X and Y lie on sides AB and AC of \\(\\triangle ABC\\), with \\(AX = 2.5\\) cm, \\(XB = 3.5\\) cm, \\(AY = 5\\) cm and \\(YC = 7\\) cm. Is \\(XY \\parallel BC\\)?",
        steps: [
          "\\(\\dfrac{AX}{XB} = \\dfrac{2.5}{3.5} = \\dfrac{5}{7}\\).",
          "\\(\\dfrac{AY}{YC} = \\dfrac{5}{7}\\).",
          "The ratios are equal, so by the converse of the Basic Proportionality Theorem, \\(XY \\parallel BC\\).",
        ],
        answer: "Yes, \\(XY \\parallel BC\\)",
      },
      selfCheckExample: {
        prompt: "D and E lie on sides AB and AC of \\(\\triangle ABC\\), with \\(AD = 3\\) cm, \\(DB = 5\\) cm, \\(AE = 4\\) cm and \\(EC = 6\\) cm. Is \\(DE \\parallel BC\\)?",
        steps: [
          "\\(\\dfrac{AD}{DB} = \\dfrac{3}{5} = 0.6\\).",
          "\\(\\dfrac{AE}{EC} = \\dfrac{4}{6} = \\dfrac{2}{3}\\), which is not 0.6.",
        ],
        answer: "No, DE is not parallel to BC",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle LMN\\), A lies on LM and B on LN, with \\(LA = 6\\) cm, \\(LM = 10\\) cm, \\(LB = 9\\) cm and \\(LN = 15\\) cm. Is \\(AB \\parallel MN\\)?", answer: "Yes: \\(\\dfrac{LA}{AM} = \\dfrac{6}{4}\\) and \\(\\dfrac{LB}{BN} = \\dfrac{9}{6}\\), both 1.5" },
        { prompt: "State the converse of the Basic Proportionality Theorem.", answer: "If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side" },
      ],
      pyqExampleId: "f36ba4f6-0a92-4064-bf88-789e774bc042",
      traps: [
        {
          title: "Mixing a piece with a whole side",
          body: "Compare piece with piece on both sides (PE/EQ with PF/FR), or whole with whole (PE/PQ with PF/PR). One piece ratio against one whole ratio gives a wrong 'not parallel'.",
        },
        {
          title: "Naming the wrong theorem",
          body: "To prove a line parallel you use the converse. The theorem itself goes the other way: it starts from a parallel line and gives the ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmtr-bpt-length",
      name: "Finding a missing length",
      intuition:
        "Three lengths are known and one is missing. Write the one proportion the theorem gives, put the numbers in, and cross-multiply.",
      definition:
        "- Write the theorem first: \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- Put in the three known lengths with their units.\n" +
        "- Cross-multiply and solve for the unknown.\n" +
        "- When a whole side is given, use \\(\\dfrac{AD}{AB} = \\dfrac{AE}{AC}\\), or first find the missing piece by subtracting.",
      formula: {
        label: "Pieces or whole sides",
        latex: "\\frac{AD}{DB} = \\frac{AE}{EC} \\quad \\text{or} \\quad \\frac{AD}{AB} = \\frac{AE}{AC}",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. \\(AD = 2.4\\) cm, \\(DB = 3.6\\) cm and \\(AE = 2\\) cm. Find EC.",
        steps: [
          "By the Basic Proportionality Theorem, \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).",
          "\\(\\dfrac{2.4}{3.6} = \\dfrac{2}{EC}\\).",
          "\\(EC = \\dfrac{2 \\times 3.6}{2.4} = 3\\).",
        ],
        answer: "\\(EC = 3\\) cm",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. \\(AE = 4\\) cm, \\(EC = 6\\) cm and \\(AB = 12.5\\) cm. Find AD.",
        steps: [
          "\\(AC = 4 + 6 = 10\\) cm.",
          "\\(\\dfrac{AD}{AB} = \\dfrac{AE}{AC}\\), so \\(\\dfrac{AD}{12.5} = \\dfrac{4}{10}\\).",
          "\\(AD = 12.5 \\times 0.4\\).",
        ],
        answer: "\\(AD = 5\\) cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. \\(AD = x\\) cm, \\(DB = 3\\) cm, \\(AE = 4\\) cm and \\(EC = 6\\) cm. Find \\(x\\).", answer: "\\(x = 2\\)" },
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\) with D on AB and E on AC. \\(AD = 3\\) cm, \\(AB = 7.5\\) cm and \\(EC = 6\\) cm. Find AE.", answer: "\\(DB = 4.5\\) cm, so \\(AE = \\dfrac{3 \\times 6}{4.5} = 4\\) cm" },
      ],
      pyqExampleId: "6b0dcd25-7305-45f4-8eb8-a25fa8453800",
      traps: [
        {
          title: "A whole side in a piece ratio",
          body: "If the question gives AB, do not put it in place of DB. Subtract first (DB = AB minus AD), or compare whole sides on both sides of the equation.",
        },
        {
          title: "Lengths shown only in the figure",
          body: "In 2026 the lengths were marked on the figure, not written in the question. Copy them into your answer first, then write the theorem and solve.",
        },
      ],
    },
  ],
};
