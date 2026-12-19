import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Aldehydes and Ketones",
  title: "Reactions of Aldehydes and Ketones: Tests, Aldol and Cannizzaro",
  oneLineDefinition:
    "Aldehydes are oxidised to acids and so reduce Tollens' and Fehling's reagents, ketones are not; both add Grignard reagents; carbonyls with an α-hydrogen give aldol condensation, aldehydes without one give the Cannizzaro reaction.",
  whyItMatters:
    "9 questions, the biggest page of the chapter: three from 2023, two from 2024, one from 2025 and three from 2026. Short answers ask aldol and Cannizzaro with examples (2024), how to tell formaldehyde from acetaldehyde and acetaldehyde from acetone (2023), and what Fehling's solution is (2026). Cannizzaro's reaction is an MCQ in both 2023 and 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-tests",
      name: "Oxidation tests: Tollens', Fehling's and iodoform",
      intuition:
        "An aldehyde still has an H on its C=O carbon, so it is easily oxidised to an acid. It grabs oxygen from mild oxidising agents and reduces them, which is what every aldehyde test sees. A ketone has no such H.",
      definition:
        "- **Oxidation:** \\(\\text{RCHO} \\xrightarrow{[\\text{O}]} \\text{RCOOH}\\) (same number of carbons). Reduction gives an alcohol.\n" +
        "- **Tollens' reagent:** ammoniacal silver nitrate, containing \\([\\text{Ag(NH}_3)_2]^+\\). An aldehyde gives a **silver mirror**.\n" +
        "- **Fehling's solution:** A (aqueous CuSO₄) + B (alkaline sodium potassium tartrate), mixed fresh. An aliphatic aldehyde gives a **red-brown precipitate of Cu₂O**. Aromatic aldehydes and ketones do not.\n" +
        "- **Iodoform test:** I₂ + NaOH gives yellow CHI₃ with a CH₃CO- group: acetaldehyde, acetone and methyl ketones; not formaldehyde.\n" +
        "- **Grignard reagent** adds to the C=O of BOTH aldehydes and ketones (secondary and tertiary alcohols after hydrolysis); HCHO gives a primary alcohol.",
      table: {
        columns: ["Reagent", "HCHO", "CH₃CHO", "CH₃COCH₃"],
        rows: [
          { cells: ["Tollens' reagent", "Silver mirror", "Silver mirror", "No change"] },
          { cells: ["Fehling's solution", "Red precipitate", "Red precipitate", "No change"] },
          { cells: ["I₂ + NaOH (iodoform)", "No change", "Yellow CHI₃", "Yellow CHI₃"] },
          { cells: ["Grignard reagent", "Adds", "Adds", "Adds"] },
        ],
      },
      practiceSet: [
        { prompt: "Name a test that tells benzaldehyde from acetaldehyde.", answer: "Fehling's test: only acetaldehyde gives the red precipitate" },
        { prompt: "What is the red precipitate in Fehling's test?", answer: "Cuprous oxide, Cu₂O" },
        { prompt: "What does CH₃MgBr give with acetone, after hydrolysis?", answer: "2-Methylpropan-2-ol, a tertiary alcohol" },
      ],
      pyqExampleId: "84a63799-b0d0-4f82-9e86-2efdddd72a58",
      traps: [
        {
          title: "Ketones giving the silver mirror",
          body: "Tollens', Fehling's and Schiff's reagents respond to ALDEHYDES. A reagent that reacts with both aldehydes and ketones is the Grignard reagent.",
        },
        {
          title: "Formaldehyde giving iodoform",
          body: "HCHO has no CH₃CO- group, so it fails the iodoform test. That is how it is told from acetaldehyde.",
        },
        {
          title: "Tollens' reagent as Ag₂O",
          body: "Tollens' reagent is the complex ion [Ag(NH₃)₂]⁺ in ammoniacal solution, not solid Ag₂O.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcak-aldol-cannizzaro",
      name: "Aldol condensation and the Cannizzaro reaction",
      intuition:
        "Alkali pulls off an α-hydrogen if the molecule has one, and the carbanion attacks a second molecule: that is aldol. With no α-hydrogen to lose, the alkali attacks the C=O itself and one molecule hands a hydride to the other: that is Cannizzaro.",
      definition:
        "- **Aldol condensation:** needs at least one **α-hydrogen**; dilute NaOH. Two molecules join to a β-hydroxy aldehyde or ketone, which loses water on heating: \\(2\\text{CH}_3\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH(OH)CH}_2\\text{CHO} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH=CHCHO}\\).\n" +
        "- **Cannizzaro reaction:** aldehydes with **no α-hydrogen**; concentrated NaOH. One molecule is oxidised to the acid salt, the other reduced to the alcohol: \\(2\\text{HCHO} + \\text{NaOH} \\rightarrow \\text{HCOONa} + \\text{CH}_3\\text{OH}\\).\n" +
        "- No α-hydrogen: HCHO, C₆H₅CHO, (CH₃)₃CCHO, CCl₃CHO.\n" +
        "- Has α-hydrogen: CH₃CHO, CH₃COCH₃, CH₃CH₂CHO.",
      table: {
        columns: ["Feature", "Aldol condensation", "Cannizzaro reaction"],
        rows: [
          { cells: ["Needs", "At least one α-H", "No α-H"] },
          { cells: ["Alkali", "Dilute NaOH", "Concentrated NaOH"] },
          { cells: ["Example", "CH₃CHO, CH₃COCH₃", "HCHO, C₆H₅CHO"] },
          { cells: ["Product", "β-Hydroxy aldehyde or ketone", "Alcohol + salt of acid"] },
        ],
      },
      practiceSet: [
        { prompt: "What does benzaldehyde give with concentrated NaOH?", answer: "Benzyl alcohol and sodium benzoate" },
        { prompt: "Does propanal give aldol condensation?", answer: "Yes: it has α-hydrogens" },
        { prompt: "What is the product when aldol is heated?", answer: "But-2-enal (crotonaldehyde)" },
      ],
      pyqExampleId: "59b08f9f-13e7-4026-aead-f26e4e522e1a",
      traps: [
        {
          title: "Cannizzaro with acetaldehyde",
          body: "CH₃CHO has three α-hydrogens, so it gives ALDOL. Cannizzaro needs an aldehyde with no α-hydrogen, such as HCHO.",
        },
        {
          title: "Counting the CHO hydrogen as α",
          body: "The α-carbon is the one NEXT to C=O. The H on the CHO carbon itself does not count, so HCHO has no α-hydrogen.",
        },
        {
          title: "Formic acid in the Cannizzaro options",
          body: "HCOOH is an acid, not an aldehyde, and gives neither reaction. It is a product (as HCOONa) of HCHO's Cannizzaro.",
        },
      ],
    },
  ],
};
