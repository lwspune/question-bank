import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AD_ACIDS_NOTE: SubtopicNote = {
  subtopicName: "Carboxylic Acids",
  title: "Carboxylic Acids",
  oneLineDefinition:
    "Comparing acid strength, making acids, alpha halogenation, and uses.",
  whyItMatters:
    "18 questions: 5 from KEAM Pharmacy and 13 from KEAM Engineering (7 from 2026). Half of them compare acid strength.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecad-strength",
      name: "Strength of carboxylic acids",
      intuition:
        "After the proton leaves, the negative charge must be carried. Groups that pull electrons help, groups that push electrons make it harder.",
      definition:
        "- Pulling power: \\(\\mathrm{NO_2}>\\mathrm{CN}>\\mathrm{F}>\\mathrm{Cl}>\\mathrm{Br}>\\mathrm{I}\\). So \\(\\mathrm{NO_2CH_2COOH}>\\mathrm{NCCH_2COOH}>\\mathrm{FCH_2COOH}>\\mathrm{ClCH_2COOH}\\).\n" +
        "- More halogens: stronger. \\(\\mathrm{CF_3COOH}>\\mathrm{CCl_3COOH}>\\mathrm{CHCl_2COOH}>\\mathrm{ClCH_2COOH}\\).\n" +
        "- Nearer to COOH: stronger.\n" +
        "- Alkyl groups push: \\(\\mathrm{HCOOH}>\\mathrm{CH_3COOH}>\\mathrm{CH_3CH_2COOH}>\\mathrm{(CH_3)_2CHCOOH}>\\mathrm{(CH_3)_3CCOOH}\\).\n" +
        "- \\(\\mathrm{pK_a}\\): \\(\\mathrm{CF_3COOH}\\) 0.23, \\(\\mathrm{CHCl_2COOH}\\) 1.26, \\(\\mathrm{FCH_2COOH}\\) 2.59, \\(\\mathrm{ClCH_2COOH}\\) 2.87, \\(\\mathrm{HCOOH}\\) 3.75, benzoic 4.19, acetic 4.76.\n" +
        "- Small \\(\\mathrm{pK_a}\\) means strong acid.",
      formula: {
        label: "Strength and pKa",
        latex: "pK_a=-\\log K_a",
      },
      authoredExample: {
        prompt: "Arrange 2-chlorobutanoic, 3-chlorobutanoic and butanoic acid in increasing strength.",
        steps: [
          "Chlorine helps more when it is nearer to COOH.",
        ],
        answer: "Butanoic < 3-chlorobutanoic < 2-chlorobutanoic",
      },
      selfCheckExample: {
        prompt: "Which is stronger: 4-nitrobenzoic acid or 4-methoxybenzoic acid?",
        steps: [
          "Nitro pulls, methoxy pushes.",
        ],
        answer: "4-nitrobenzoic acid",
      },
      practiceSet: [
        { prompt: "Highest pKa: strongest or weakest acid?", answer: "weakest" },
        { prompt: "Stronger: bromoacetic or iodoacetic acid?", answer: "bromoacetic acid" },
        { prompt: "Stronger: methanoic or ethanoic acid?", answer: "methanoic acid" },
        { prompt: "Stronger: phenol or acetic acid?", answer: "acetic acid" },
      ],
      pyqExampleId: "d07e1b2c-b3b8-4d52-9c98-c0aa206570ca",
      traps: [
        {
          title: "pKa turned round",
          body: "\"Highest \\(pK_a\\)\" asks for the weakest acid. In a list of substituted acids that is the one without a pulling group.",
        },
        {
          title: "Cyano above fluoro",
          body: "Fluorine is the most electronegative atom, but the groups \\(\\mathrm{NO_2}\\) and \\(\\mathrm{CN}\\) pull more strongly.",
        },
        {
          title: "Two chlorine against one fluorine",
          body: "The number of halogens matters more here. Dichloroacetic acid is stronger than fluoroacetic acid.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecad-make",
      name: "Preparation of carboxylic acids",
      intuition:
        "An acid is the last stage of oxidation of a carbon that keeps its place in the chain. It can also be built by adding carbon dioxide.",
      definition:
        "- Primary alcohol: \\(\\mathrm{KMnO_4}\\), acidified dichromate, or **Jones reagent** (\\(\\mathrm{CrO_3}\\) in \\(\\mathrm{H_2SO_4}\\)).\n" +
        "- Alkylbenzene with \\(\\mathrm{KMnO_4/KOH}\\): any side chain with a benzylic hydrogen becomes one \\(\\mathrm{-COOH}\\). A tert-butyl group resists.\n" +
        "- **Grignard with dry ice**: \\(\\mathrm{RMgX}+\\mathrm{CO_2}\\), then acid: \\(\\mathrm{RCOOH}\\), one carbon more.\n" +
        "- Nitriles and amides: boil with acid or alkali.",
      formula: {
        label: "From a Grignard reagent",
        latex: "RMgX\\xrightarrow[2)\\,H_3O^+]{1)\\,CO_2}RCOOH",
      },
      authoredExample: {
        prompt: "How is 1-bromobutane changed into pentanoic acid through a Grignard reagent?",
        steps: [
          "Mg in dry ether gives butylmagnesium bromide.",
          "\\(\\mathrm{CO_2}\\) adds one carbon; acid sets the product free.",
        ],
        answer: "Mg, then dry ice, then dilute acid",
      },
      selfCheckExample: {
        prompt: "Which acid forms when p-xylene is oxidised strongly?",
        steps: [
          "Both methyl groups become COOH.",
        ],
        answer: "Terephthalic acid",
      },
      practiceSet: [
        { prompt: "Ethylbenzene with hot alkaline permanganate, then acid?", answer: "benzoic acid" },
        { prompt: "Methylmagnesium bromide with dry ice?", answer: "ethanoic acid" },
        { prompt: "Propanenitrile boiled with acid gives?", answer: "propanoic acid" },
        { prompt: "Does tert-butylbenzene give benzoic acid?", answer: "no" },
      ],
      pyqExampleId: "3cf2b98b-0de3-4760-9545-0a4264aa6b0f",
      traps: [
        {
          title: "Length of the side chain",
          body: "A side chain of three carbons does not give phenylpropanoic acid. All of it is cut to one carbon.",
        },
        {
          title: "Weak oxidants",
          body: "Tollens and Fehling solutions oxidise aldehydes, not alcohols. For a primary alcohol Jones reagent is needed.",
        },
        {
          title: "Position does not change",
          body: "The \\(\\mathrm{-COOH}\\) takes the place of the bromine. A group in meta stays in meta.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecad-uses",
      name: "Alpha halogenation and uses",
      intuition:
        "With red phosphorus a halogen enters next to the COOH group. For this the acid needs a hydrogen on that carbon.",
      definition:
        "- **Hell-Volhard-Zelinsky (HVZ)**: \\(\\mathrm{RCH_2COOH}\\) with \\(\\mathrm{X_2}\\) and red P gives \\(\\mathrm{RCHXCOOH}\\).\n" +
        "- No \\(\\alpha\\)-hydrogen, no reaction: \\(\\mathrm{HCOOH}\\), benzoic acid, \\(\\mathrm{CCl_3COOH}\\).\n" +
        "- **Methanoic acid**: rubber, textile, dyeing, leather, electroplating.\n" +
        "- **Ethanoic acid**: solvent, vinegar. **Hexanedioic acid**: nylon-6,6.\n" +
        "- Benzoic esters: perfumes. Sodium benzoate: food preservative. Higher fatty acids: soaps and detergents.\n" +
        "- Benzaldehyde: perfumes.",
      formula: {
        label: "HVZ reaction",
        latex: "RCH_2COOH\\xrightarrow[2)\\,H_2O]{1)\\,X_2/P}RCHXCOOH",
      },
      authoredExample: {
        prompt: "Does 2,2-dimethylpropanoic acid give the HVZ reaction?",
        steps: [
          "The \\(\\alpha\\)-carbon carries three methyl groups and no hydrogen.",
        ],
        answer: "No",
      },
      selfCheckExample: {
        prompt: "Name the product of butanoic acid with bromine and red phosphorus.",
        steps: [
          "Br goes to C2.",
        ],
        answer: "2-bromobutanoic acid",
      },
      practiceSet: [
        { prompt: "Acid in vinegar?", answer: "ethanoic acid" },
        { prompt: "Acid needed for nylon-6,6?", answer: "hexanedioic acid" },
        { prompt: "Salt used to preserve food?", answer: "sodium benzoate" },
        { prompt: "Alpha hydrogens in ethanoic acid?", answer: "3" },
      ],
      pyqExampleId: "36e6efff-88d4-49ac-8fde-eaba1d97782d",
      traps: [
        {
          title: "Aldehydes are not acids",
          body: "An aldehyde with \\(\\alpha\\)-hydrogens is offered. HVZ is a reaction of carboxylic acids.",
        },
        {
          title: "Adipic acid",
          body: "It is a raw material for nylon, not for detergents. Detergents come from long chain acids.",
        },
      ],
    },
  ],
};
