import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AK_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Aldehydes and Ketones",
  title: "Reactions of Aldehydes and Ketones: Addition, Fehling's Test, Aldol and Cannizzaro",
  oneLineDefinition:
    "The electron-poor carbonyl carbon takes nucleophilic addition, faster in aldehydes than in ketones; mild oxidising agents such as Fehling's and Tollens' reagents oxidise only aldehydes; an α-hydrogen allows aldol condensation, and an aldehyde without one gives the Cannizzaro reaction.",
  whyItMatters:
    "4 questions: two from 2023, one from 2025 and one from 2026. The 2023 written answer gives ethanal with dilute NaOH and then heat, and asks the two products by formula and IUPAC name. The 2026 written answer asks why aldehydes are more reactive than ketones in nucleophilic addition. The one-mark parts ask which solution is Fehling solution A (2023, a blank) and which aldehyde undergoes the Cannizzaro reaction (2025, an MCQ).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcak-addition-rate",
      name: "Nucleophilic addition: why aldehydes react faster",
      intuition:
        "Oxygen pulls the electrons of C=O towards itself, so the carbon is left slightly positive and a nucleophile is drawn to it. Anything that crowds that carbon, or pushes electrons back onto it, slows the attack. A ketone does both more than an aldehyde.",
      definition:
        "- **Mechanism:** the nucleophile attacks the carbonyl carbon, which changes from **sp² to sp³**; the tetrahedral alkoxide then takes up H⁺.\n" +
        "- Alkenes take **electrophilic** addition; aldehydes and ketones take **nucleophilic** addition.\n" +
        "- **Steric reason:** a ketone has two fairly large groups on the carbonyl carbon, an aldehyde only one (and a small H), so the nucleophile reaches an aldehyde's carbon more easily.\n" +
        "- **Electronic reason:** alkyl groups release electrons. Two of them in a ketone lower the positive charge on the carbonyl carbon more than one does in an aldehyde, so the ketone is **less electrophilic**.\n" +
        "- **Aromatic aldehydes:** resonance with the ring lowers the polarity of C=O, so benzaldehyde is less reactive than propanal.\n" +
        "- **Ammonia derivatives** (H₂N-Z) add and then lose water, giving C=N-Z.",
      table: {
        columns: ["Reagent", "Product with ethanal"],
        rows: [
          { cells: ["Hydroxylamine, NH₂OH", "Ethanal oxime, CH₃CH=NOH"] },
          { cells: ["Hydrazine, NH₂NH₂", "Ethanal hydrazone, CH₃CH=NNH₂"] },
          { cells: ["Phenylhydrazine, C₆H₅NHNH₂", "Ethanal phenylhydrazone, CH₃CH=NNHC₆H₅"] },
          { cells: ["Semicarbazide, NH₂NHCONH₂", "Ethanal semicarbazone, CH₃CH=NNHCONH₂"] },
          { cells: ["HCN", "Ethanal cyanohydrin, CH₃CH(OH)CN"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange butanone, butanal and methanal in increasing order of reactivity towards nucleophilic addition.",
        steps: [
          "Butanone is a ketone with two alkyl groups on the carbonyl carbon: most crowded and least electrophilic.",
          "Butanal has one alkyl group and one H.",
          "Methanal has two H atoms and no alkyl group: least crowded and most electrophilic.",
        ],
        answer: "Butanone < butanal < methanal",
      },
      practiceSet: [
        { prompt: "Which is more reactive towards nucleophilic addition, benzaldehyde or propanal?", answer: "Propanal: resonance with the ring lowers the polarity of benzaldehyde's C=O" },
        { prompt: "Name the product of propanone with hydroxylamine.", answer: "Propanone oxime (acetone oxime), (CH₃)₂C=NOH" },
        { prompt: "What is the hybridisation of the carbonyl carbon before and after a nucleophile adds to it?", answer: "sp² before, sp³ after" },
      ],
      pyqExampleId: "980ebc31-c5e4-45df-9af7-a29481e5278f",
      traps: [
        {
          title: "Giving only one reason",
          body: "The board asks for a 'why ... explain' answer worth more than a mark. Give BOTH reasons, the steric one and the electronic one, or half the marks go.",
        },
        {
          title: "Saying alkyl groups pull electrons",
          body: "Alkyl groups RELEASE electrons. That is why they lower the positive charge on the carbonyl carbon and slow the nucleophile.",
        },
        {
          title: "Calling it electrophilic addition",
          body: "The attacking species is a NUCLEOPHILE, which goes to the carbon. Electrophilic addition belongs to alkenes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcak-fehling-tollens",
      name: "Fehling's and Tollens' tests",
      intuition:
        "An aldehyde still has an H on its carbonyl carbon, so even a weak oxidising agent turns it into an acid. The reagent is reduced at the same time, and that change (a silver mirror, a red solid) is what you see. A ketone has no such H and leaves both reagents unchanged.",
      definition:
        "- **Fehling's reagent** is two solutions mixed in equal amounts just before the test. **Fehling solution A is aqueous copper sulphate**; **Fehling solution B is alkaline sodium potassium tartrate (Rochelle salt)**.\n" +
        "- Heating an aldehyde with Fehling's reagent gives a **reddish brown precipitate** of Cu₂O. **Aromatic aldehydes do not give this test.**\n" +
        "- **Tollens' reagent** is freshly prepared ammoniacal silver nitrate. Warming an aldehyde with it gives a bright **silver mirror**, and the aldehyde becomes the carboxylate ion. Aromatic aldehydes give this test too.\n" +
        "- Ketones give neither test, so these tests tell aldehydes from ketones.",
      table: {
        columns: ["Test", "Butanal", "Benzaldehyde", "Butanone"],
        rows: [
          {
            cells: ["Fehling's reagent (A + B)", "Reddish brown precipitate", "No change", "No change"],
            pyqExampleId: "bde988a4-3a49-4b35-8225-c2e83c41c83b",
            noteAmber: "Board 2023 asked, as a blank, the compound whose aqueous solution is Fehling solution A.",
          },
          { cells: ["Tollens' reagent", "Silver mirror", "Silver mirror", "No change"] },
        ],
      },
      selfCheckExample: {
        prompt: "How would you tell pentanal from pentan-3-one with Tollens' reagent? Say what each shows.",
        steps: [
          "Pentanal is an aldehyde, so a mild oxidising agent oxidises it.",
          "Warm each with freshly made ammoniacal silver nitrate.",
          "Pentanal reduces Ag⁺ to silver metal; the ketone does not react.",
        ],
        answer: "Pentanal gives a silver mirror; pentan-3-one gives none",
      },
      practiceSet: [
        { prompt: "What is the reddish brown precipitate in a positive Fehling's test?", answer: "Copper(I) oxide, Cu₂O" },
        { prompt: "Write True or False: benzaldehyde gives a red precipitate with Fehling's reagent.", answer: "False: aromatic aldehydes do not respond to Fehling's test" },
        { prompt: "What is Tollens' reagent?", answer: "Freshly prepared ammoniacal silver nitrate solution" },
      ],
      pyqExampleId: "bde988a4-3a49-4b35-8225-c2e83c41c83b",
      traps: [
        {
          title: "Swapping solutions A and B",
          body: "A is the copper sulphate solution. B is the alkaline Rochelle salt (sodium potassium tartrate). The blue colour belongs to A.",
        },
        {
          title: "Using Fehling's test on benzaldehyde",
          body: "Benzaldehyde gives Tollens' test but NOT Fehling's test. Use Tollens' reagent to show an aromatic aldehyde.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjcak-aldol-cannizzaro",
      name: "Aldol condensation and the Cannizzaro reaction",
      intuition:
        "Whether an aldehyde has an α-hydrogen decides its fate in alkali. If it has one, dilute alkali pulls it off, and the carbanion formed attacks a second molecule: that is aldol. If it has none, concentrated alkali makes one molecule hand a hydride to another, so one is reduced and the other oxidised: that is Cannizzaro.",
      definition:
        "- The **α-hydrogens** are acidic because the carbonyl group withdraws electrons and the ion formed is stabilised by resonance.\n" +
        "- **Aldol reaction:** an aldehyde or ketone with at least one α-H, with **dilute alkali**, gives a **β-hydroxy aldehyde (aldol)** or **β-hydroxy ketone (ketol)**.\n" +
        "- **Aldol condensation:** on heating, the aldol loses water and gives an **α,β-unsaturated** carbonyl compound.\n" +
        "- **Cannizzaro reaction:** an aldehyde with **no α-H** (methanal, benzaldehyde, 2,2-dimethylpropanal), heated with **concentrated alkali**, gives an **alcohol and the salt of a carboxylic acid** (disproportionation).",
      formula: {
        label: "Aldol condensation of an aldehyde with an α-hydrogen",
        latex: "\\(2\\,\\text{R-CH}_2\\text{-CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{R-CH}_2\\text{-CH(OH)-CH(R)-CHO} \\xrightarrow[-\\text{H}_2\\text{O}]{\\Delta} \\text{R-CH}_2\\text{-CH=C(R)-CHO}\\)",
        symbols: [
          { symbol: "\\(\\text{R}\\)", meaning: "H or an alkyl group" },
          { symbol: "\\(\\Delta\\)", meaning: "heat" },
        ],
      },
      authoredExample: {
        prompt: "Propanal is treated with dilute NaOH and the product is heated. Write the two products with their IUPAC names.",
        steps: [
          "Propanal, CH₃CH₂CHO, has α-hydrogens on the CH₂, so it gives the aldol reaction.",
          "The α-carbon of one molecule joins the carbonyl carbon of the other: \\(2\\,\\text{CH}_3\\text{CH}_2\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH}_2\\text{CH(OH)CH(CH}_3)\\text{CHO}\\)",
          "This aldol is 3-hydroxy-2-methylpentanal (the main chain has five carbons, counted from the CHO carbon as C1).",
          "Heating removes water between C2 and C3: \\(\\text{CH}_3\\text{CH}_2\\text{CH(OH)CH(CH}_3)\\text{CHO} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH}_2\\text{CH=C(CH}_3)\\text{CHO} + \\text{H}_2\\text{O}\\)",
        ],
        answer: "3-Hydroxy-2-methylpentanal, then 2-methylpent-2-enal",
      },
      selfCheckExample: {
        prompt: "2,2-Dimethylpropanal, (CH₃)₃CCHO, is heated with concentrated NaOH. Name the reaction and the two products.",
        steps: [
          "The carbon next to CHO carries three CH₃ groups and no hydrogen, so there is no α-H and no aldol reaction.",
          "With concentrated alkali, one molecule is reduced and one oxidised.",
          "\\(2\\,(\\text{CH}_3)_3\\text{CCHO} + \\text{NaOH} \\rightarrow (\\text{CH}_3)_3\\text{CCH}_2\\text{OH} + (\\text{CH}_3)_3\\text{CCOONa}\\)",
        ],
        answer: "Cannizzaro reaction: 2,2-dimethylpropan-1-ol and sodium 2,2-dimethylpropanoate",
      },
      practiceSet: [
        { prompt: "Which of ethanal, methanal and propanal undergoes the Cannizzaro reaction?", answer: "Methanal: it has no α-hydrogen" },
        { prompt: "What do two molecules of methanal give with concentrated KOH?", answer: "Methanol and potassium methanoate (potassium formate)" },
        { prompt: "Name the kind of compound an aldol is.", answer: "A β-hydroxy aldehyde" },
      ],
      pyqExampleId: "a9169a94-0b4c-4db4-83c0-bbd6c2afcc9c",
      traps: [
        {
          title: "Cannizzaro with dilute alkali",
          body: "Aldol uses DILUTE alkali; the Cannizzaro reaction needs CONCENTRATED alkali and heat. Write the strength over the arrow.",
        },
        {
          title: "Picking an aldehyde that has an α-hydrogen",
          body: "Ethanal, propanal and 2-methylpropanal all have an α-H, so they give aldol, not Cannizzaro. Look at the carbon next to CHO before choosing.",
        },
        {
          title: "Stopping at the aldol when heat is shown",
          body: "If the arrow shows heat or loss of water, the answer is the α,β-unsaturated aldehyde, not the aldol. Give both when both arrows are drawn.",
        },
        {
          title: "Two acids from Cannizzaro",
          body: "One molecule becomes an ALCOHOL and the other the SALT of an acid. Both products are needed for full marks.",
        },
      ],
    },
  ],
};
