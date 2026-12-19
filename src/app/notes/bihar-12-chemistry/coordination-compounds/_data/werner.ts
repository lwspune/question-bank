import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CC_WERNER_NOTE: SubtopicNote = {
  subtopicName: "Werner’s Theory of Coordination Compounds",
  title: "Werner's Theory, Double Salts and Complex Salts",
  oneLineDefinition:
    "Werner (1898) said a metal in a complex has a primary valency (ionisable, met by anions outside the bracket) and a secondary valency (non-ionisable, the coordination number, met by ligands inside the bracket); a complex salt keeps its complex ion in water, a double salt does not.",
  whyItMatters:
    "5 questions: three from 2023 and one each from 2024 and 2026. A 2023 short answer asks the difference between a double salt and a complex salt. The MCQs ask who gave the first theory of coordination compounds and which compound is a double salt (2023), which platinum complex conducts best (2024) and how many ions [Co(NH₃)₅Cl]Cl₂ gives in water (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhccc-werner-theory",
      name: "Primary and secondary valency; counting ions",
      intuition:
        "Werner noticed that adding silver nitrate to cobalt ammine chlorides precipitated only some of the chloride. The chloride outside the bracket is loose and ionises; the chloride inside is held to the metal and does not. Count the ions outside the bracket and you know the conductivity.",
      definition:
        "- **Alfred Werner (1898)** gave the first theory of coordination compounds.\n" +
        "- **Primary valency:** ionisable; equal to the oxidation state; satisfied by negative ions written OUTSIDE the square bracket.\n" +
        "- **Secondary valency:** non-ionisable; equal to the coordination number; satisfied by ligands INSIDE the bracket, pointing in fixed directions (octahedral for 6, tetrahedral or square planar for 4).\n" +
        "- **Ions in water** = 1 complex ion + the counter ions outside the bracket.\n" +
        "- More ions means higher molar conductance and more AgCl precipitated per mole (for chloride outside the bracket).",
      formula: {
        label: "Ions given in water",
        latex: "\\text{ions} = 1 + \\text{number of counter ions outside the bracket}",
      },
      authoredExample: {
        prompt: "How many moles of AgCl are precipitated when excess AgNO₃ is added to a solution of 1 mol of [Co(NH₃)₄Cl₂]Cl? How many ions does the compound give?",
        steps: [
          "[Co(NH₃)₄Cl₂]Cl → [Co(NH₃)₄Cl₂]⁺ + Cl⁻.",
          "Only the one Cl⁻ outside the bracket reacts with Ag⁺: 1 mol of AgCl.",
          "Ions = 1 complex ion + 1 Cl⁻ = 2.",
        ],
        answer: "1 mol of AgCl; 2 ions",
      },
      selfCheckExample: {
        prompt: "How many ions does [Cr(H₂O)₆]Cl₃ give in water?",
        steps: ["1 complex ion + 3 Cl⁻."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Who proposed the first theory of coordination compounds, and when?", answer: "Alfred Werner, in 1898" },
        { prompt: "Which of [Co(NH₃)₆]Cl₃ and [Co(NH₃)₄Cl₂]Cl has the higher molar conductance?", answer: "[Co(NH₃)₆]Cl₃: it gives 4 ions against 2" },
        { prompt: "Which valency of Werner's theory equals the coordination number?", answer: "The secondary valency" },
      ],
      pyqExampleId: "c14ff6b2-ba38-4303-9bb3-e78342382b0b",
      traps: [
        {
          title: "Counting the chloride inside the bracket",
          body: "A ligand inside the square bracket does NOT ionise. [Co(NH₃)₅Cl]Cl₂ gives 3 ions, not 4.",
        },
        {
          title: "More ligands, more conductance",
          body: "Conductance follows the number of IONS in solution, so the complex with the most counter ions outside the bracket conducts best.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhccc-double-complex",
      name: "Double salt and complex salt",
      intuition:
        "Both look like two salts crystallised together. Dissolve them: a double salt falls apart into all its simple ions, but a complex salt keeps its complex ion whole, so its metal ion no longer gives its usual tests.",
      definition:
        "- **Double salt:** exists only in the solid; in water it dissociates completely into its simple ions, and the solution gives the tests of every ion. Examples: potash alum K₂SO₄·Al₂(SO₄)₃·24H₂O, Mohr's salt FeSO₄·(NH₄)₂SO₄·6H₂O, carnallite KCl·MgCl₂·6H₂O.\n" +
        "- **Complex salt:** keeps its complex ion in the solid and in solution; the ions inside the complex do not give their tests. Example: K₄[Fe(CN)₆] gives K⁺ and [Fe(CN)₆]⁴⁻, but no Fe²⁺ or CN⁻.",
      table: {
        columns: ["Point", "Double salt", "Complex salt"],
        rows: [
          { cells: ["In water", "Splits into all its simple ions", "Complex ion stays intact"] },
          { cells: ["Tests of ions", "Gives the tests of all ions", "Ions inside the complex do not respond"] },
          { cells: ["Exists as", "Solid only", "Solid and in solution"] },
          { cells: ["Example", "Potash alum, Mohr's salt", "K₄[Fe(CN)₆]"], noteAmber: "Board 2023 asked this difference and named potash alum in an MCQ." },
        ],
      },
      practiceSet: [
        { prompt: "Is Mohr's salt a double salt or a complex salt?", answer: "A double salt" },
        { prompt: "Does a solution of K₄[Fe(CN)₆] give the test for Fe²⁺?", answer: "No: the iron is held in the complex ion [Fe(CN)₆]⁴⁻" },
      ],
      pyqExampleId: "dfb5fd15-b86c-48a9-ae9c-7061510ec4b4",
      traps: [
        {
          title: "Potassium ferrocyanide as a double salt",
          body: "K₄[Fe(CN)₆] is a COMPLEX salt. Potash alum and Mohr's salt are the double salts.",
        },
      ],
    },
  ],
};
