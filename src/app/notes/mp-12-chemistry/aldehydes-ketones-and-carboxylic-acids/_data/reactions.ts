import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_AK_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Chemical Reactions of Aldehydes and Ketones",
  title: "Reactions of Aldehydes and Ketones: Addition, Tests, Aldol, Cannizzaro",
  oneLineDefinition:
    "The polar C=O takes nucleophilic addition and can be reduced to an alcohol or to CH₂ (Clemmensen); only aldehydes are oxidised by Tollens' and Fehling's reagents; an acidic α-hydrogen allows aldol condensation, and an aldehyde without one gives the Cannizzaro reaction.",
  whyItMatters:
    "6 questions: one from 2023, two from 2024, one from 2025 and two from 2026. Written answers ask five reactions to complete (2023), Cannizzaro's and Rosenmund's reactions with equations (2024) and two differences between the Cannizzaro reaction and aldol condensation (2026). One-mark parts ask the nature of the α-hydrogen (2024), the two solutions of Fehling's reagent (2025) and whether aldehydes and ketones take nucleophilic addition (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcak-nucleophilic",
      name: "Nucleophilic addition and reduction of C=O",
      intuition:
        "In an alkene the π electrons are shared evenly and attract an electrophile. In C=O the oxygen has pulled the electrons towards itself, leaving the carbon electron-poor, so a nucleophile attacks that carbon instead.",
      definition:
        "- **Mechanism:** the nucleophile attacks the carbonyl carbon, which changes from sp² to sp³; the tetrahedral alkoxide formed picks up H⁺. Overall, Nu and H add across C=O.\n" +
        "- Contrary to the **electrophilic** addition of alkenes, aldehydes and ketones take **nucleophilic** addition.\n" +
        "- **Examples:** HCN gives cyanohydrins; sodium hydrogensulphite gives addition compounds; a Grignard reagent, then hydrolysis, gives an alcohol.\n" +
        "- **Reduction to alcohols:** NaBH₄ or LiAlH₄; aldehydes give primary alcohols, ketones secondary alcohols.\n" +
        "- **Reduction to CH₂:** **Clemmensen** (zinc amalgam and concentrated HCl) or **Wolff-Kishner** (hydrazine, then heating with KOH in ethylene glycol).",
      table: {
        columns: ["Reagent", "Product from propanone, CH₃COCH₃"],
        rows: [
          { cells: ["HCN", "Cyanohydrin, (CH₃)₂C(OH)CN"] },
          { cells: ["C₂H₅MgBr, then H₃O⁺", "2-Methylbutan-2-ol, a tertiary alcohol"] },
          { cells: ["NaBH₄", "Propan-2-ol"] },
          { cells: ["Zn-Hg and conc. HCl (Clemmensen)", "Propane"] },
          { cells: ["NH₂NH₂, then KOH in ethylene glycol (Wolff-Kishner)", "Propane"] },
        ],
      },
      selfCheckExample: {
        prompt: "Complete the reaction of butanone with zinc amalgam and concentrated HCl, and name it.",
        steps: [
          "Zn-Hg with concentrated HCl reduces C=O to CH₂ (Clemmensen reduction).",
          "\\(\\text{CH}_3\\text{COCH}_2\\text{CH}_3 \\xrightarrow{\\text{Zn-Hg, conc. HCl}} \\text{CH}_3\\text{CH}_2\\text{CH}_2\\text{CH}_3 + \\text{H}_2\\text{O}\\)",
        ],
        answer: "Butane; the reaction is Clemmensen reduction",
      },
      practiceSet: [
        { prompt: "Write True or False: NaBH₄ reduces an aldehyde to a secondary alcohol.", answer: "False: an aldehyde gives a primary alcohol" },
        { prompt: "Name the reduction that uses hydrazine and then KOH in ethylene glycol.", answer: "Wolff-Kishner reduction" },
        { prompt: "What is the hybridisation of the carbonyl carbon in the intermediate after a nucleophile attacks it?", answer: "sp³ (a tetrahedral alkoxide)" },
      ],
      pyqExampleId: "67eb6437-b3b3-4e48-b550-3c96b201f507",
      traps: [
        {
          title: "Calling the addition electrophilic",
          body: "Alkenes take electrophilic addition. The carbonyl carbon is electron-poor, so aldehydes and ketones take NUCLEOPHILIC addition.",
        },
        {
          title: "Clemmensen giving an alcohol",
          body: "Clemmensen and Wolff-Kishner remove the oxygen completely, C=O to CH₂. An alcohol comes from NaBH₄ or LiAlH₄.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcak-silver-copper",
      name: "Tollens' and Fehling's tests",
      intuition:
        "An aldehyde still has a hydrogen on its carbonyl carbon, so even a mild oxidising agent turns it into an acid. The reagent is reduced in the process (silver ions to silver, Cu²⁺ to Cu₂O), and that change is what you see. A ketone has no such hydrogen.",
      definition:
        "- **Tollens' test:** warm the aldehyde with freshly prepared **ammoniacal silver nitrate**; a bright **silver mirror** forms and the aldehyde becomes the carboxylate ion: \\(\\text{RCHO} + 2[\\text{Ag(NH}_3)_2]^+ + 3\\text{OH}^- \\rightarrow \\text{RCOO}^- + 2\\text{Ag} + 2\\text{H}_2\\text{O} + 4\\text{NH}_3\\).\n" +
        "- **Fehling's reagent** is two solutions mixed in equal amounts just before the test: **Fehling solution A**, aqueous copper sulphate, and **Fehling solution B**, alkaline sodium potassium tartrate (Rochelle salt).\n" +
        "- Heating an aldehyde with Fehling's reagent gives a **reddish brown precipitate** (Cu₂O). **Aromatic aldehydes do not respond** to this test.\n" +
        "- Ketones give neither test, which is how the two families are told apart.",
      table: {
        columns: ["Test", "Ethanal", "Benzaldehyde", "Propanone"],
        rows: [
          { cells: ["Tollens' reagent", "Silver mirror", "Silver mirror", "No change"] },
          { cells: ["Fehling's reagent", "Reddish brown precipitate", "No change", "No change"] },
        ],
      },
      selfCheckExample: {
        prompt: "How would you tell propanal from propanone by a simple test? Say what is seen.",
        steps: [
          "Propanal is an aldehyde, so it is oxidised by a mild oxidising agent; propanone is a ketone and is not.",
          "Warm each with Tollens' reagent.",
        ],
        answer: "Propanal gives a silver mirror; propanone gives no change.",
      },
      practiceSet: [
        { prompt: "What is the reddish brown precipitate in Fehling's test?", answer: "Copper(I) oxide, Cu₂O" },
        { prompt: "Does benzaldehyde give Fehling's test?", answer: "No. Aromatic aldehydes do not respond, though benzaldehyde does give Tollens' test" },
        { prompt: "Name the silver-containing ion in Tollens' reagent.", answer: "The diamminesilver(I) ion, [Ag(NH₃)₂]⁺" },
      ],
      pyqExampleId: "2d58ad44-bc55-4294-b22a-a1d6dbd8a738",
      traps: [
        {
          title: "Swapping Fehling's A and B",
          body: "Solution A holds the copper sulphate. Solution B is the alkaline Rochelle salt (sodium potassium tartrate).",
        },
        {
          title: "Expecting benzaldehyde to pass Fehling's test",
          body: "Aromatic aldehydes give the silver mirror but NOT the Fehling's precipitate. Use Fehling's to tell ethanal from benzaldehyde.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcak-alpha-hydrogen",
      name: "The α-hydrogen: aldol condensation or the Cannizzaro reaction",
      intuition:
        "Look at the carbon next to C=O. If it carries a hydrogen, dilute alkali pulls it off and the carbanion joins a second molecule: aldol. If there is none, concentrated alkali attacks the C=O itself and one molecule is oxidised while another is reduced: Cannizzaro.",
      definition:
        "- **The α-hydrogen is acidic:** the C=O group withdraws electrons strongly, and the carbanion left behind is resonance-stabilised.\n" +
        "- **Aldol condensation:** aldehydes and ketones with **at least one α-hydrogen**, with **dilute alkali**, give a β-hydroxy aldehyde (aldol) or β-hydroxy ketone (ketol), which loses water to an α,β-unsaturated compound. For propanal: \\(2\\text{CH}_3\\text{CH}_2\\text{CHO} \\xrightarrow{\\text{dil. NaOH}} \\text{CH}_3\\text{CH}_2\\text{CH(OH)CH(CH}_3)\\text{CHO} \\xrightarrow{\\Delta} \\text{CH}_3\\text{CH}_2\\text{CH=C(CH}_3)\\text{CHO}\\).\n" +
        "- **Cannizzaro reaction:** aldehydes with **no α-hydrogen**, heated with **concentrated alkali**, disproportionate: one molecule is reduced to the alcohol, another oxidised to the salt of the acid. For benzaldehyde: \\(2\\text{C}_6\\text{H}_5\\text{CHO} + \\text{NaOH} \\xrightarrow{\\Delta} \\text{C}_6\\text{H}_5\\text{CH}_2\\text{OH} + \\text{C}_6\\text{H}_5\\text{COONa}\\).\n" +
        "- No α-hydrogen: HCHO, C₆H₅CHO, (CH₃)₃CCHO. With α-hydrogens: CH₃CHO, CH₃CH₂CHO, CH₃COCH₃.",
      table: {
        columns: ["Point", "Aldol condensation", "Cannizzaro reaction"],
        rows: [
          {
            cells: ["α-Hydrogen", "At least one needed; it is acidic", "None present"],
            pyqExampleId: "fa00024c-cdb8-444e-a361-f41688ce75f9",
            noteAmber: "Board 2024 asked the nature of the α-hydrogen as an MCQ: acidic.",
          },
          { cells: ["Alkali", "Dilute", "Concentrated, with heat"] },
          { cells: ["What happens", "Two molecules join, then lose water", "Disproportionation: one oxidised, one reduced"] },
          {
            cells: ["Products", "β-Hydroxy aldehyde or ketone, then an α,β-unsaturated one", "An alcohol and the salt of a carboxylic acid"],
            pyqExampleId: "fadd7c42-dbbf-44e4-b97e-455374582d0d",
            noteAmber: "Board 2024 asked Cannizzaro's reaction with its equation.",
          },
          { cells: ["Examples", "Propanal, propanone", "Benzaldehyde, 2,2-dimethylpropanal"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of ethanal, 2,2-dimethylpropanal and propanone gives the Cannizzaro reaction? Give the reason.",
        steps: [
          "Cannizzaro needs an ALDEHYDE with no α-hydrogen.",
          "Ethanal has three α-hydrogens, so it gives aldol. Propanone is a ketone with six α-hydrogens.",
          "In 2,2-dimethylpropanal, (CH₃)₃CCHO, the α-carbon carries three CH₃ groups and no hydrogen.",
        ],
        answer: "2,2-Dimethylpropanal, because it is an aldehyde with no α-hydrogen",
      },
      practiceSet: [
        { prompt: "How many α-hydrogens does butanal, CH₃CH₂CH₂CHO, have?", answer: "Two, on the CH₂ next to CHO" },
        { prompt: "Name the aldol formed from ethanal with dilute NaOH, before any heating.", answer: "3-Hydroxybutanal, CH₃CH(OH)CH₂CHO" },
        { prompt: "Does benzophenone, C₆H₅COC₆H₅, give aldol condensation?", answer: "No. It has no α-hydrogen, and as a ketone it gives no Cannizzaro reaction either" },
      ],
      pyqExampleId: "90c21ff2-d312-4935-b972-81fe39702da2",
      traps: [
        {
          title: "Cannizzaro with dilute alkali",
          body: "Dilute alkali is the aldol condition. The Cannizzaro reaction needs CONCENTRATED alkali and heat.",
        },
        {
          title: "Counting the CHO hydrogen as an α-hydrogen",
          body: "The α-carbon is the one NEXT to C=O. The hydrogen on the CHO carbon itself never counts, so HCHO and C₆H₅CHO have none.",
        },
        {
          title: "Calling the α-hydrogen basic",
          body: "It is ACIDIC: alkali can remove it as H⁺ because the C=O stabilises the carbanion left behind.",
        },
      ],
    },
  ],
};
