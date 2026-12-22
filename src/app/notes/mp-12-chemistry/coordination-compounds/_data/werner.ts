import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CC_WERNER_NOTE: SubtopicNote = {
  subtopicName: "Werner’s Theory of Coordination Compounds",
  title: "Werner's Theory: Primary and Secondary Valences",
  oneLineDefinition:
    "Werner (1898) gave a metal in a complex two kinds of valence: a primary valence that ionises and is met by negative ions outside the bracket, and a secondary valence, fixed for the metal, that equals the coordination number and is met by ligands inside the bracket.",
  whyItMatters:
    "1 question: a 2024 one-mark part asking who propounded the theory of coordination compounds. Werner's primary valence also turns up as a match-the-column item in 2023, so know both valences and what satisfies each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpccc-two-valences",
      name: "Werner's two valences and the AgCl test",
      intuition:
        "Werner added silver nitrate to cobalt chloride ammonia compounds and found that some of the chloride came down as AgCl at once and some never did. The chloride that comes down is loose, outside the metal's grip. The chloride that stays is held to the metal like the ammonia. Split every compound into these two groups and its behaviour in water follows.",
      definition:
        "- **Alfred Werner, a Swiss chemist, propounded his theory of coordination compounds in 1898.**\n" +
        "- **Primary valence:** normally ionisable, satisfied by negative ions. Today we call it the oxidation state. These ions are the counter ions written outside the square bracket.\n" +
        "- **Secondary valence:** non-ionisable, satisfied by neutral molecules or negative ions, equal to the coordination number and fixed for a metal. These groups sit inside the bracket.\n" +
        "- The secondary valence groups point in fixed directions in space. Octahedral, tetrahedral and square planar shapes are the common ones.\n" +
        "- Only ions outside the bracket give their tests in water: 1 mol of a compound with n chloride counter ions gives n mol of AgCl with excess AgNO₃.",
      formula: {
        label: "Ions in water from one formula unit",
        latex: "\\text{ions} = 1\\ (\\text{complex ion}) + \\text{number of counter ions}",
      },
      authoredExample: {
        prompt: "PtCl₄·4NH₃ gives two moles of AgCl per mole with excess AgNO₃. Write its formula in Werner's way, give the primary and secondary valence of Pt, and say how many ions it gives in water.",
        steps: [
          "Two Cl⁻ precipitate, so two Cl⁻ are counter ions outside the bracket.",
          "The other two Cl⁻ and the four NH₃ stay on the metal: \\([\\text{Pt(NH}_3)_4\\text{Cl}_2]\\text{Cl}_2\\).",
          "Primary valence = oxidation state: \\(x + 2(-1) = +2\\), so \\(x = +4\\).",
          "Secondary valence = groups inside the bracket = 4 + 2 = 6.",
          "Ions in water: \\(1 + 2 = 3\\).",
        ],
        answer: "[Pt(NH₃)₄Cl₂]Cl₂; primary valence 4, secondary valence 6; 3 ions",
      },
      selfCheckExample: {
        prompt: "How many moles of AgCl are precipitated from 1 mol of [Cr(NH₃)₄Cl₂]Cl by excess AgNO₃?",
        steps: ["Only the one Cl⁻ outside the bracket reacts with Ag⁺."],
        answer: "1 mol",
      },
      practiceSet: [
        { prompt: "Which of Werner's valences is satisfied only by negative ions?", answer: "The primary valence" },
        { prompt: "Which of Werner's valences equals the coordination number?", answer: "The secondary valence" },
        { prompt: "What is the secondary valence of cobalt in CoCl₃·4NH₃?", answer: "6 (four NH₃ and two Cl⁻ inside the bracket: [Co(NH₃)₄Cl₂]Cl)" },
      ],
      pyqExampleId: "4310095e-3dbf-4e36-813d-12c454778404",
      traps: [
        {
          title: "Swapping the two valences",
          body: "The PRIMARY valence is the oxidation state (ionisable). The SECONDARY valence is the coordination number (non-ionisable). A match item pairs primary valence with negative ions.",
        },
        {
          title: "Counting chloride inside the bracket as free",
          body: "A chloride written inside the square bracket is bonded to the metal and gives no AgCl. Count only the ions outside the bracket.",
        },
      ],
    },
  ],
};
