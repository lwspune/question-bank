import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_TR_BPT_NOTE: SubtopicNote = {
  subtopicName: "Basic Proportionality Theorem",
  title: "The Basic Proportionality Theorem and Its Converse",
  oneLineDefinition:
    "A line drawn parallel to one side of a triangle, cutting the other two sides at distinct points, divides those two sides in the same ratio; and a line that divides two sides in the same ratio is parallel to the third side.",
  whyItMatters:
    "51 questions, thirty-five of them from the board papers. Every year from 2023 to 2026 the board asked for the theorem's statement and proof, and for a length or an unknown x from a line parallel to one side; the converse comes in proofs that a triangle is isosceles or a quadrilateral is a trapezium.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmtr-bpt-proof",
      name: "Statement and proof of the theorem",
      intuition:
        "Triangles with the same height have areas in the ratio of their bases. Two such triangles on the same base between the same parallels have equal areas, and the theorem drops out of that.",
      definition:
        "- **Theorem:** in \\(\\Delta ABC\\), if \\(DE \\parallel BC\\) with D on AB and E on AC, then \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- **Given / To prove / Construction / Proof:** write all four headings.\n" +
        "- **Construction:** join BE and CD; draw \\(EN \\perp AB\\) and \\(DM \\perp AC\\).\n" +
        "- \\(\\dfrac{\\text{ar}(ADE)}{\\text{ar}(BDE)} = \\dfrac{\\frac{1}{2} AD \\cdot EN}{\\frac{1}{2} DB \\cdot EN} = \\dfrac{AD}{DB}\\), and likewise \\(\\dfrac{\\text{ar}(ADE)}{\\text{ar}(DEC)} = \\dfrac{AE}{EC}\\).\n" +
        "- \\(\\text{ar}(BDE) = \\text{ar}(DEC)\\): same base DE, between the same parallels DE and BC. So the two ratios are equal.\n" +
        "- Questions often add a short use of the theorem after the proof.",
      formula: {
        label: "Basic Proportionality Theorem",
        latex: "DE \\parallel BC \\Rightarrow \\frac{AD}{DB} = \\frac{AE}{EC}",
      },
      authoredExample: {
        prompt: "Use the theorem to show that if three parallel lines cut two transversals, they cut them in the same ratio: lines l ∥ m ∥ n cut one transversal at A, B, C and another at D, E, F.",
        steps: [
          "Join AF, meeting m at G.",
          "In \\(\\Delta ACF\\), \\(BG \\parallel CF\\), so \\(\\dfrac{AB}{BC} = \\dfrac{AG}{GF}\\).",
          "In \\(\\Delta FAD\\), \\(GE \\parallel AD\\), so \\(\\dfrac{AG}{GF} = \\dfrac{DE}{EF}\\).",
          "Hence \\(\\dfrac{AB}{BC} = \\dfrac{DE}{EF}\\).",
        ],
        answer: "AB/BC = DE/EF",
      },
      selfCheckExample: {
        prompt: "In the proof, why is ar(BDE) = ar(DEC)?",
        steps: [
          "Both triangles stand on DE, and their third vertices B and C lie on BC, which is parallel to DE.",
        ],
        answer: "Same base, between the same parallels",
      },
      practiceSet: [
        { prompt: "State the Basic Proportionality Theorem.", answer: "A line parallel to one side of a triangle, meeting the other two sides at distinct points, divides them in the same ratio" },
        { prompt: "Using the theorem, show that the line through the mid-point of one side, parallel to another side, bisects the third side.", answer: "AD/DB = 1, so AE/EC = 1" },
      ],
      pyqExampleId: "b70e3002-ce29-4b9c-993b-6b907021c0f6",
      traps: [
        {
          title: "Skipping the construction",
          body: "The proof needs BE and CD joined and the two perpendiculars drawn; without them the area ratios have no heights to cancel (board 2024 and 2026 proofs).",
        },
        {
          title: "No reason for the equal areas",
          body: "Write the reason in full: triangles on the same base and between the same parallels are equal in area.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-bpt",
      name: "Using the theorem to find lengths",
      intuition:
        "Once DE is parallel to BC, the top part of each side compares with the bottom part in the same way. Write the ratio and cross-multiply.",
      definition:
        "- \\(DE \\parallel BC\\): \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- Equivalent forms: \\(\\dfrac{AD}{AB} = \\dfrac{AE}{AC}\\) and \\(\\dfrac{DB}{AB} = \\dfrac{EC}{AC}\\).\n" +
        "- Use **part : part** or **part : whole** on both sides, never mixed.\n" +
        "- With an unknown \\(x\\), cross-multiply and solve; reject any value that makes a length zero or negative.\n" +
        "- Several parallel lines across a trapezium or a triangle cut every transversal in the same ratio.",
      formula: {
        label: "Forms",
        latex: "\\frac{AD}{DB} = \\frac{AE}{EC}, \\qquad \\frac{AD}{AB} = \\frac{AE}{AC}",
      },
      authoredExample: {
        prompt: "In \\(\\Delta ABC\\), \\(DE \\parallel BC\\), AD = \\(x + 1\\), DB = \\(3x - 1\\), AE = \\(x + 3\\), EC = \\(3x + 4\\). Find \\(x\\).",
        steps: [
          "\\((x + 1)(3x + 4) = (x + 3)(3x - 1)\\).",
          "\\(3x^2 + 7x + 4 = 3x^2 + 8x - 3\\), so \\(x = 7\\).",
          "Check: AD = 8, DB = 20, AE = 10, EC = 25, and \\(\\dfrac{8}{20} = \\dfrac{10}{25}\\).",
        ],
        answer: "x = 7",
      },
      selfCheckExample: {
        prompt: "\\(DE \\parallel BC\\), AD = 3 cm, AB = 8 cm, AC = 16 cm. Find EC.",
        steps: [
          "\\(\\dfrac{AD}{AB} = \\dfrac{AE}{AC}\\): \\(AE = 6\\) cm.",
          "\\(EC = 16 - 6\\).",
        ],
        answer: "10 cm",
      },
      practiceSet: [
        { prompt: "\\(DE \\parallel BC\\), AD = 1.5 cm, DB = 3 cm, AE = 1 cm. Find EC.", answer: "2 cm" },
        { prompt: "\\(PQ \\parallel BC\\), \\(\\dfrac{AP}{PB} = \\dfrac{2}{5}\\), AC = 14 cm. Find AQ.", answer: "4 cm" },
        { prompt: "\\(DE \\parallel BC\\), AD = x, DB = x − 1, AE = x + 3, EC = x + 1. Find x.", answer: "x(x + 1) = (x + 3)(x − 1): x = 3" },
      ],
      pyqExampleId: "24c6c64e-a39a-43c0-a50e-cb7e827ed766",
      traps: [
        {
          title: "Answering AE when EC was asked",
          body: "With AD = 4, AB = 9 and AC = 13.5, the ratio gives AE = 6; the question asks for EC = 7.5 cm, which is the key (board 2024 MCQ).",
        },
        {
          title: "Keeping a value that makes a length zero",
          body: "When the equation in x has two roots, test each in the lengths: a root that makes a side 0 or negative is rejected, so the answer is 2 only, not 0 and 2 (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmtr-bpt-converse",
      name: "The converse: proving lines parallel",
      intuition:
        "Run the theorem backwards: if a line cuts two sides in the same ratio, it has to be parallel to the third side. Parallel lines then hand you equal angles.",
      definition:
        "- **Converse:** if \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\), then \\(DE \\parallel BC\\).\n" +
        "- To test whether \\(EF \\parallel QR\\), work out both ratios (as decimals or fractions) and compare.\n" +
        "- Once lines are parallel, **corresponding angles** are equal: this turns a ratio into an angle fact, for example a triangle with two equal angles is **isosceles**.\n" +
        "- If the diagonals of a quadrilateral cut each other in the same ratio, it is a **trapezium**.",
      formula: {
        label: "Converse",
        latex: "\\frac{AD}{DB} = \\frac{AE}{EC} \\Rightarrow DE \\parallel BC",
      },
      authoredExample: {
        prompt: "E and F lie on PQ and PR. PE = 2.4 cm, EQ = 3.6 cm, PF = 3 cm, FR = 4.5 cm. Is EF ∥ QR?",
        steps: [
          "\\(\\dfrac{PE}{EQ} = \\dfrac{2.4}{3.6} = \\dfrac{2}{3}\\) and \\(\\dfrac{PF}{FR} = \\dfrac{3}{4.5} = \\dfrac{2}{3}\\).",
          "The ratios are equal, so by the converse, \\(EF \\parallel QR\\).",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "In \\(\\Delta ABC\\), \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\) and \\(\\angle ADE = \\angle ACB\\). What kind of triangle is ABC?",
        steps: [
          "The converse gives \\(DE \\parallel BC\\), so \\(\\angle ADE = \\angle ABC\\).",
          "So \\(\\angle ABC = \\angle ACB\\).",
        ],
        answer: "Isosceles, with AB = AC",
      },
      practiceSet: [
        { prompt: "PE = 4, EQ = 4.5, PF = 8, FR = 9. Is EF ∥ QR?", answer: "Yes: 8/9 both" },
        { prompt: "PE = 3, EQ = 3, PF = 3.5, FR = 4. Is EF ∥ QR?", answer: "No: 1 ≠ 7/8" },
        { prompt: "The diagonals of ABCD meet at O with AO/OC = BO/OD. What is ABCD?", answer: "A trapezium" },
      ],
      pyqExampleId: "2ebbc44d-f740-47aa-a19c-e8f293ab6099",
      traps: [
        {
          title: "Using the theorem where the converse is needed",
          body: "When the ratio is given and the parallel is to be proved, the reason is the converse of the theorem, not the theorem (board 2025 isosceles proofs).",
        },
        {
          title: "Any quadrilateral with proportional diagonals",
          body: "Diagonals dividing each other proportionally give a trapezium, not a parallelogram; a parallelogram is the special case where both ratios are 1 (board 2024 MCQ).",
        },
      ],
    },
  ],
};
