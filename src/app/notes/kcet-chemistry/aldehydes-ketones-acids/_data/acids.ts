import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_AD_ACIDS_NOTE: SubtopicNote = {
  subtopicName: "Alpha Hydrogen, Iodoform Test and Acids",
  title: "Alpha Hydrogen, Iodoform Test and Acids",
  oneLineDefinition:
    "Reactions that need a hydrogen next to the carbonyl group, and what makes an acid strong.",
  whyItMatters:
    "6 questions, 5 of them EASY. The iodoform test came in 2022 and again in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccad-iodoform",
      name: "Iodoform test",
      intuition:
        "Iodine and alkali break off a methyl group that is next to a carbonyl group. It falls out as a yellow solid.",
      definition:
        "- Reagent: \\(\\mathrm{I_2}\\) + NaOH (or NaOI). Yellow **\\(\\mathrm{CHI_3}\\)** with a sharp smell.\n" +
        "- **Positive**: \\(\\mathrm{CH_3CO-}\\) joined to H or C. Ethanal, acetone, acetophenone, all methyl ketones.\n" +
        "- **Positive also**: \\(\\mathrm{CH_3CH(OH)-}\\). Ethanol, propan-2-ol, butan-2-ol.\n" +
        "- **Negative**: methanol, propan-1-ol, propanal, benzaldehyde, pentan-3-one.\n" +
        "- **Negative**: ethanoic acid, its esters and amides, though they have \\(\\mathrm{CH_3CO}\\).\n" +
        "- The rest of the ketone becomes an acid with one carbon less.",
      visualizationSlug: "jee-haloform",
      formula: {
        label: "Haloform reaction",
        latex: "\\mathrm{RCOCH_3+3NaOI\\to RCOONa+CHI_3\\downarrow+2NaOH}",
      },
      authoredExample: {
        prompt: "Which of ethanol, methanol and propan-1-ol gives the test?",
        steps: [
          "Only ethanol has the \\(\\mathrm{CH_3CH(OH)}\\) group.",
        ],
        answer: "Ethanol",
      },
      selfCheckExample: {
        prompt: "Name the acid formed (after acidification) when acetophenone gives the iodoform test.",
        steps: [
          "The ring keeps the carbonyl carbon.",
        ],
        answer: "Benzoic acid",
      },
      practiceSet: [
        { prompt: "Colour of iodoform?", answer: "yellow" },
        { prompt: "Does propan-2-ol give the test?", answer: "yes" },
        { prompt: "Does propanal give the test?", answer: "no" },
        { prompt: "Test to tell ethanal from methanal?", answer: "iodoform" },
      ],
      pyqExampleId: "601f7675-92a4-4d24-9ca1-c10542526346",
      traps: [
        {
          title: "Fehling's test for two ketones",
          body: "Pentan-2-one and pentan-3-one are both ketones, so Fehling's and Benedict's tests fail with both.",
        },
        {
          title: "Methyl next to C=O is not enough",
          body: "Ethanoic acid has \\(\\mathrm{CH_3CO}\\) as well. In alkali it becomes acetate, whose methyl group is not attacked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccad-alpha",
      name: "Aldol and HVZ reactions",
      intuition:
        "The hydrogen on the carbon next to C=O is slightly acidic. Alkali or a halogen can take it away.",
      definition:
        "- **Aldol**: needs an \\(\\alpha\\)-hydrogen. Dilute alkali gives a \\(\\beta\\)-hydroxy carbonyl compound; heat removes water to give C=C-C=O.\n" +
        "- **Crossed aldol**: best when one partner has no \\(\\alpha\\)-hydrogen, such as benzaldehyde.\n" +
        "- **Cannizzaro**: aldehydes **without** \\(\\alpha\\)-hydrogen: HCHO, \\(\\mathrm{C_6H_5CHO}\\), \\(\\mathrm{(CH_3)_3CCHO}\\).\n" +
        "- **HVZ**: acid with \\(\\alpha\\)-hydrogen + \\(\\mathrm{Cl_2}\\) or \\(\\mathrm{Br_2}\\) with **red P**: \\(\\alpha\\)-halo acid.\n" +
        "- HCOOH, \\(\\mathrm{C_6H_5COOH}\\) and \\(\\mathrm{(CH_3)_3CCOOH}\\) do not give HVZ.",
      formula: {
        label: "Crossed aldol",
        latex: "\\mathrm{C_6H_5CHO+CH_3COC_6H_5\\ \\xrightarrow{OH^-}\\ C_6H_5CH=CHCOC_6H_5+H_2O}",
      },
      authoredExample: {
        prompt: "Name the final product when ethanal is warmed with dilute NaOH.",
        steps: [
          "Aldol: 3-hydroxybutanal.",
          "Water is lost on warming.",
        ],
        answer: "But-2-enal",
      },
      selfCheckExample: {
        prompt: "Which of propanal and 2,2-dimethylpropanal gives the Cannizzaro reaction?",
        steps: [
          "It must have no hydrogen on the alpha carbon.",
        ],
        answer: "2,2-Dimethylpropanal",
      },
      practiceSet: [
        { prompt: "Common name of benzalacetophenone?", answer: "chalcone" },
        { prompt: "Catalyst of the HVZ reaction?", answer: "red phosphorus" },
        { prompt: "Product of ethanoic acid with chlorine and red phosphorus?", answer: "chloroethanoic acid" },
        { prompt: "Alpha hydrogens in acetone?", answer: "6" },
      ],
      pyqExampleId: "7650069b-4640-4aaa-9dbd-ebdc1435cf30",
      traps: [
        {
          title: "Aldehyde attacks the ring",
          body: "In the 2026 question on benzaldehyde and acetophenone, some options show a new bond on the benzene ring. In an aldol reaction the ring is untouched; the methyl carbon of the ketone attacks C=O.",
        },
        {
          title: "Losing the carbonyl group",
          body: "\\(\\mathrm{C_6H_5CH=CHC_6H_5}\\) has no C=O. The carbonyl group of acetophenone must still be in the product.",
        },
        {
          title: "The first reason sounds chemical",
          body: "Acid strength does not decide HVZ. Methanoic acid has no second carbon, so it has no \\(\\alpha\\)-hydrogen.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccad-acidity",
      name: "Acidity of carboxylic acids",
      intuition:
        "An acid is strong when its negative ion is stable. In the carboxylate ion two oxygen atoms share the charge equally.",
      definition:
        "- Carboxylic acid > carbonic acid > phenol > water > alcohol.\n" +
        "- **Electron-pulling** groups raise acidity: \\(\\mathrm{CF_3COOH}\\) > \\(\\mathrm{CCl_3COOH}\\) > \\(\\mathrm{CHCl_2COOH}\\) > \\(\\mathrm{NO_2CH_2COOH}\\) > \\(\\mathrm{FCH_2COOH}\\) > \\(\\mathrm{ClCH_2COOH}\\).\n" +
        "- **Alkyl groups** lower it: HCOOH > \\(\\mathrm{CH_3COOH}\\) > \\(\\mathrm{C_2H_5COOH}\\).\n" +
        "- \\(\\mathrm{C_6H_5COOH}\\) lies between HCOOH and \\(\\mathrm{CH_3COOH}\\).\n" +
        "- The effect fades with **distance** from COOH.\n" +
        "- \\(\\mathrm{NaHCO_3}\\) gives bubbles with an acid but not with phenol.",
      formula: {
        label: "Number of chlorine atoms",
        latex: "\\mathrm{CCl_3COOH>CHCl_2COOH>CH_2ClCOOH>CH_3COOH}",
      },
      authoredExample: {
        prompt: "Which is the stronger acid, 2-chlorobutanoic or 4-chlorobutanoic acid?",
        steps: [
          "Chlorine on C-2 is nearer to COOH.",
        ],
        answer: "2-Chlorobutanoic acid",
      },
      selfCheckExample: {
        prompt: "How do you tell benzoic acid from phenol in one step?",
        steps: [
          "Only the acid is strong enough to free carbon dioxide.",
        ],
        answer: "Add sodium bicarbonate: benzoic acid gives bubbles",
      },
      practiceSet: [
        { prompt: "Stronger: methanoic or ethanoic acid?", answer: "methanoic" },
        { prompt: "Oxygen atoms sharing the charge in carboxylate?", answer: "2" },
        { prompt: "Stronger: fluoro or chloroethanoic acid?", answer: "fluoro" },
        { prompt: "Gas with sodium bicarbonate?", answer: "carbon dioxide" },
      ],
      pyqExampleId: "9dd1be79-cb09-4afb-b3dd-c10b94d0a240",
      traps: [
        {
          title: "Dimers and hydrogen bonds",
          body: "Both are true of carboxylic acids. They explain the high boiling point, not the acidity.",
        },
        {
          title: "Phenoxide has more structures",
          body: "Phenoxide has more resonance structures, but most put the charge on carbon. Two equal structures on oxygen are better.",
        },
      ],
    },
  ],
};
