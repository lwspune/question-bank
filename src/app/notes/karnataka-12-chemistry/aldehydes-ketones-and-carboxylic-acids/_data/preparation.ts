import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AK_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Aldehydes and Ketones",
  title: "Making Aldehydes and Ketones: Named Routes, Alkynes and Alcohols",
  oneLineDefinition:
    "The starting compound names the method: an acid chloride gives an aldehyde by Rosenmund reduction, a nitrile by the Stephen reaction, toluene by the Etard reaction, benzene by Gatterman-Koch or Friedel-Crafts acylation; alkynes take up water and alcohols are oxidised.",
  whyItMatters:
    "1 question, the 2026 Exam 2 long answer (Q39, 5 marks): benzoyl chloride to benzaldehyde with the equation and the reaction's name (3 marks), then aldol condensation with an example (2 marks). The routes on this page also open the identify-the-compound puzzles of 2025 and 2026, which start from an alcohol or an alkyne.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacak-named-routes",
      name: "Named preparations and what each starts from",
      intuition:
        "Before you write anything, look at what the question hands you. An acid chloride, a nitrile, toluene and benzene each have their own named reaction, and the reagent over the arrow is what the examiner reads first.",
      definition:
        "- **Rosenmund reduction:** an acid chloride is hydrogenated over **palladium on barium sulphate** to the aldehyde: \\(\\text{R-COCl} + \\text{H}_2 \\xrightarrow{\\text{Pd-BaSO}_4} \\text{R-CHO} + \\text{HCl}\\).\n" +
        "- **Stephen reaction:** a nitrile is reduced by **SnCl₂ and HCl** to an imine, and hydrolysis gives the aldehyde: \\(\\text{R-CN} + \\text{SnCl}_2 + \\text{HCl} \\rightarrow \\text{R-CH=NH} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-CHO}\\).\n" +
        "- **DIBAL-H** reduces nitriles, and also esters, to aldehydes.\n" +
        "- **Etard reaction:** **chromyl chloride** turns the CH₃ of toluene into a chromium complex, which water breaks down to benzaldehyde.\n" +
        "- **Gatterman-Koch reaction:** benzene with CO and HCl over anhydrous AlCl₃ or CuCl gives benzaldehyde.\n" +
        "- **Friedel-Crafts acylation:** benzene with an acid chloride and anhydrous AlCl₃ gives an aryl **ketone**: \\(\\text{C}_6\\text{H}_6 + \\text{R-COCl} \\xrightarrow{\\text{anhyd. AlCl}_3} \\text{C}_6\\text{H}_5\\text{-CO-R} + \\text{HCl}\\).",
      table: {
        columns: ["Name", "Start from", "Reagent over the arrow", "Gives"],
        rows: [
          { cells: ["Rosenmund reduction", "Acid chloride", "H₂, Pd on BaSO₄", "Aldehyde"] },
          { cells: ["Stephen reaction", "Nitrile", "SnCl₂ and HCl, then H₃O⁺", "Aldehyde"] },
          { cells: ["Etard reaction", "Toluene", "CrO₂Cl₂ in CS₂, then H₃O⁺", "Benzaldehyde"] },
          { cells: ["Gatterman-Koch reaction", "Benzene", "CO and HCl, anhydrous AlCl₃ or CuCl", "Benzaldehyde"] },
          { cells: ["Friedel-Crafts acylation", "Benzene", "RCOCl, anhydrous AlCl₃", "Aryl ketone"] },
        ],
      },
      selfCheckExample: {
        prompt: "How is ethanal made from ethanenitrile, CH₃CN? Name the reaction and write the steps.",
        steps: [
          "A nitrile is the starting compound, so this is the Stephen reaction.",
          "\\(\\text{CH}_3\\text{CN} + \\text{SnCl}_2 + \\text{HCl} \\rightarrow \\text{CH}_3\\text{CH=NH}\\) (the imine)",
          "\\(\\text{CH}_3\\text{CH=NH} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{CH}_3\\text{CHO}\\)",
        ],
        answer: "Stephen reaction: reduction by SnCl₂ and HCl to the imine, then hydrolysis to ethanal",
      },
      practiceSet: [
        { prompt: "Name the reaction in which benzene, carbon monoxide and hydrogen chloride give benzaldehyde.", answer: "Gatterman-Koch reaction" },
        { prompt: "Which ketone forms from benzene and ethanoyl chloride with anhydrous AlCl₃?", answer: "Acetophenone, C₆H₅COCH₃" },
        { prompt: "Name a reagent that reduces an ester to an aldehyde.", answer: "DIBAL-H (diisobutylaluminium hydride)" },
      ],
      pyqExampleId: "b7bdc03b-8869-4e9f-8c78-f905cdcf3e44",
      traps: [
        {
          title: "Writing an alcohol as the Rosenmund product",
          body: "Rosenmund reduction stops at the aldehyde, RCHO. Write HCl as the second product too: an equation that is not balanced loses its mark.",
        },
        {
          title: "Giving only the reagent when the name is asked",
          body: "When a question says name the reaction, write the name (Rosenmund reduction, Etard reaction) as well as the equation. The equation alone answers only half.",
        },
        {
          title: "Running two parts of a long answer together",
          body: "A five-mark question here comes as parts of 3 and 2 marks. Write each part under its own label, (a) then (b), so every part is found and marked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacak-alkyne-alcohol",
      name: "Carbonyl compounds from alkynes and alcohols",
      intuition:
        "Two everyday routes feed the board's identify-the-compound puzzles. Water added across a triple bond gives an enol that turns into a carbonyl compound, and an alcohol that loses two hydrogens becomes an aldehyde or a ketone.",
      definition:
        "- **Hydration of alkynes:** water adds to an alkyne in the presence of **H₂SO₄ and HgSO₄**. **Ethyne gives ethanal (acetaldehyde); every other alkyne gives a ketone**, because the OH goes to the inner carbon.\n" +
        "- **Oxidation of alcohols:** a primary alcohol gives an aldehyde and a secondary alcohol a ketone. A mild reagent such as **PCC** or **CrO₃ in an anhydrous medium** stops a primary alcohol at the aldehyde.\n" +
        "- **Dehydrogenation:** alcohol vapour passed over heated **Cu or Ag** gives an aldehyde (primary) or a ketone (secondary). It suits volatile alcohols and is used in industry.",
      formula: {
        label: "Hydration of a terminal alkyne",
        latex: "\\(\\text{R-C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}_2\\text{SO}_4,\\ \\text{HgSO}_4} \\text{R-CO-CH}_3\\)",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "an alkyl group; with R = H the alkyne is ethyne and the product is ethanal instead" },
        ],
      },
      authoredExample: {
        prompt: "Which carbonyl compound forms when but-1-yne, CH₃CH₂C≡CH, is treated with water in the presence of H₂SO₄ and HgSO₄? Write the equation.",
        steps: [
          "Water adds across the triple bond: H goes to the end carbon and OH to the inner carbon, giving an enol.",
          "The enol changes at once into the keto form, so the C=O sits on the second carbon.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{C}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}_2\\text{SO}_4,\\ \\text{HgSO}_4} \\text{CH}_3\\text{CH}_2\\text{COCH}_3\\)",
        ],
        answer: "Butanone (butan-2-one), CH₃CH₂COCH₃, a ketone",
      },
      selfCheckExample: {
        prompt: "Only one alkyne gives an aldehyde, not a ketone, when it takes up water with H₂SO₄ and HgSO₄. Which alkyne, and what is the product?",
        steps: [
          "Every other alkyne puts the OH on a carbon that still carries a carbon group, which ends as a ketone.",
          "Ethyne has only hydrogens on its two carbons, so the C=O carbon keeps a hydrogen.",
        ],
        answer: "Ethyne, HC≡CH, gives ethanal, CH₃CHO",
      },
      practiceSet: [
        { prompt: "What does propan-2-ol give when its vapour is passed over heated copper?", answer: "Propanone, CH₃COCH₃" },
        { prompt: "Name a reagent that oxidises ethanol to ethanal without going on to ethanoic acid.", answer: "PCC, or CrO₃ in an anhydrous medium" },
        { prompt: "Which ketone does but-2-yne, CH₃C≡CCH₃, give on hydration with H₂SO₄ and HgSO₄?", answer: "Butanone, CH₃COCH₂CH₃" },
      ],
      traps: [
        {
          title: "Expecting an aldehyde from every alkyne",
          body: "Only ethyne gives an aldehyde. Propyne, butyne and every other alkyne give ketones on hydration.",
        },
        {
          title: "Using acidified KMnO₄ to stop at an aldehyde",
          body: "A strong oxidising agent carries a primary alcohol on to the carboxylic acid. To stop at the aldehyde, use PCC or CrO₃ in an anhydrous medium.",
        },
      ],
    },
  ],
};
