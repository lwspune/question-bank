import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AD_REACT_NOTE: SubtopicNote = {
  subtopicName: "Reactions and Tests",
  title: "Reactions and Tests",
  oneLineDefinition:
    "Telling aldehydes from ketones, turning C=O into a CH2 group, aldol and Cannizzaro reactions.",
  whyItMatters:
    "16 questions: 6 from KEAM Pharmacy and 10 from KEAM Engineering (5 from 2025). Look for the alpha hydrogen.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecad-tests",
      name: "Tests for aldehydes and methyl ketones",
      intuition:
        "An aldehyde has a hydrogen on its carbonyl carbon and is oxidised even by weak agents. A ketone is not.",
      definition:
        "- **Tollens**: \\(\\mathrm{[Ag(NH_3)_2]^+}\\), silver mirror with all aldehydes. It leaves ketones and double bonds untouched.\n" +
        "- **Fehling**: A is \\(\\mathrm{CuSO_4}\\) solution, B is alkaline sodium potassium tartrate. Red-brown \\(\\mathrm{Cu_2O}\\) with aliphatic aldehydes, not with benzaldehyde.\n" +
        "- **Iodoform**: \\(\\mathrm{I_2}\\) and NaOH, yellow \\(\\mathrm{CHI_3}\\) with \\(\\mathrm{CH_3CO-}\\) or \\(\\mathrm{CH_3CH(OH)-}\\).\n" +
        "- \\(\\mathrm{NaHSO_3}\\): adds to aldehydes and methyl ketones. 2,4-DNP: orange solid with both classes.\n" +
        "- Strong oxidation of a ketone breaks the chain beside the C=O.",
      formula: {
        label: "Fehling's test",
        latex: "RCHO+2Cu^{2+}+5OH^-\\rightarrow RCOO^-+Cu_2O+3H_2O",
      },
      authoredExample: {
        prompt: "How can propanal and propanone be told apart?",
        steps: [
          "Only the aldehyde reduces silver ions.",
        ],
        answer: "Tollens' reagent gives a silver mirror with propanal",
      },
      selfCheckExample: {
        prompt: "Which of ethanol, methanol and propan-2-ol give iodoform?",
        steps: [
          "\\(\\mathrm{CH_3CH(OH)-}\\) is needed.",
        ],
        answer: "Ethanol and propan-2-ol",
      },
      practiceSet: [
        { prompt: "Colour of iodoform?", answer: "yellow" },
        { prompt: "Benzaldehyde with Fehling's solution?", answer: "no reaction" },
        { prompt: "Pentan-3-one: iodoform test?", answer: "negative" },
        { prompt: "Formula of the red-brown solid in Fehling's test?", answer: "\\(\\mathrm{Cu_2O}\\)" },
      ],
      pyqExampleId: "b39705e7-40b9-48ac-bc34-7ee76df5acde",
      traps: [
        {
          title: "Cuprous or cupric",
          body: "Copper goes from \\(+2\\) to \\(+1\\), so the solid is cuprous oxide. Cupric oxide is black.",
        },
        {
          title: "Two aromatic ketones",
          body: "Acetophenone and benzophenone both fail with Tollens. Only the first has a methyl group on C=O, so iodine and alkali separate them.",
        },
        {
          title: "A ring ketone in the same molecule",
          body: "Tollens' reagent oxidises only the \\(\\mathrm{-CHO}\\) group. A strong agent would attack more.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecad-reduce",
      name: "Clemmensen and Wolff-Kishner reductions",
      intuition:
        "Here the oxygen is removed fully and a \\(\\mathrm{CH_2}\\) group remains. One method uses acid and the other uses base.",
      definition:
        "- **Clemmensen**: Zn-Hg and conc. HCl.\n" +
        "- **Wolff-Kishner**: hydrazine, then KOH in ethylene glycol with heat.\n" +
        "- \\(\\mathrm{LiAlH_4}\\), \\(\\mathrm{NaBH_4}\\) and \\(\\mathrm{H_2/Ni}\\) stop at the alcohol.",
      visualizationSlug: "cet-acetophenone-reductions",
      formula: {
        label: "Both give",
        latex: "R_2C{=}O\\rightarrow R_2CH_2",
      },
      authoredExample: {
        prompt: "Name the product when acetophenone is reduced with Zn-Hg and conc. HCl.",
        steps: [
          "\\(\\mathrm{C_6H_5COCH_3}\\) becomes \\(\\mathrm{C_6H_5CH_2CH_3}\\).",
        ],
        answer: "Ethylbenzene",
      },
      selfCheckExample: {
        prompt: "A ketone also has a group that acid destroys. Which reduction is safer?",
        steps: [
          "Choose the basic method.",
        ],
        answer: "Wolff-Kishner",
      },
      practiceSet: [
        { prompt: "Butanone by Clemmensen gives?", answer: "butane" },
        { prompt: "Reagent used first in Wolff-Kishner?", answer: "hydrazine" },
        { prompt: "Propanone with sodium borohydride gives?", answer: "propan-2-ol" },
        { prompt: "Medium in the Clemmensen reduction?", answer: "strongly acidic" },
      ],
      pyqExampleId: "f8258939-c6ec-440e-a010-909a0aa19c2d",
      traps: [
        {
          title: "Same product, other reagent",
          body: "Hydrazine with KOH also gives an alkane. The name Clemmensen belongs only to zinc amalgam with acid.",
        },
        {
          title: "Alcohol or alkane",
          body: "Nickel with hydrogen and \\(\\mathrm{LiAlH_4}\\) keep the oxygen as OH.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecad-aldol",
      name: "Aldol and Cannizzaro reactions",
      intuition:
        "A hydrogen next to C=O can be taken by a base. If there is one, the aldol reaction follows; if not, Cannizzaro.",
      definition:
        "- **Aldol**: needs an \\(\\alpha\\)-hydrogen. Dilute NaOH joins two molecules; heat removes water and gives an \\(\\alpha,\\beta\\)-unsaturated compound.\n" +
        "- **Cross aldol** (Claisen-Schmidt): benzaldehyde and acetophenone at 293 K give \\(\\mathrm{C_6H_5CH=CHCOC_6H_5}\\), benzalacetophenone.\n" +
        "- **Cannizzaro**: aldehydes without \\(\\alpha\\)-hydrogen with conc. NaOH give an alcohol and an acid salt. \\(\\mathrm{HCHO}\\), \\(\\mathrm{C_6H_5CHO}\\), \\(\\mathrm{(CH_3)_3CCHO}\\).",
      formula: {
        label: "Cannizzaro",
        latex: "2HCHO+NaOH\\rightarrow CH_3OH+HCOONa",
      },
      authoredExample: {
        prompt: "What does ethanal give with dilute NaOH and heat?",
        steps: [
          "Two molecules join to 3-hydroxybutanal.",
          "Water leaves on heating.",
        ],
        answer: "But-2-enal",
      },
      selfCheckExample: {
        prompt: "Name the products of benzaldehyde with concentrated NaOH.",
        steps: [
          "One molecule is reduced and one oxidised.",
        ],
        answer: "Benzyl alcohol and sodium benzoate",
      },
      practiceSet: [
        { prompt: "Does propanal have an alpha hydrogen?", answer: "yes" },
        { prompt: "Does methanal give the aldol reaction with itself?", answer: "no" },
        { prompt: "Type of reaction in Cannizzaro?", answer: "disproportionation" },
        { prompt: "Alpha hydrogens in acetophenone?", answer: "3" },
      ],
      pyqExampleId: "29d18a58-903e-4c39-8ba1-4aaa4f728b3c",
      traps: [
        {
          title: "Water is lost",
          body: "The final product has a C=C bond. An option that still has an OH group and no C=C bond cannot be right after water has left.",
        },
        {
          title: "Which partner has the methyl group",
          body: "The ketone gives the \\(\\alpha\\)-carbon. With benzophenone nothing can happen, because it has no \\(\\alpha\\)-hydrogen.",
        },
        {
          title: "A ketone in the Cannizzaro list",
          body: "Benzophenone does not react either, but KEAM's answer is ethanal, the aldehyde with \\(\\alpha\\)-hydrogens.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecad-ring",
      name: "Nitration of benzaldehyde",
      intuition:
        "The CHO group pulls electrons out of the ring. The ring then reacts slowly, and the new group goes to the meta position.",
      definition:
        "- \\(\\mathrm{-CHO}\\), \\(\\mathrm{-COR}\\) and \\(\\mathrm{-COOH}\\) deactivate the ring and direct to meta.\n" +
        "- Benzaldehyde with conc. \\(\\mathrm{HNO_3}\\) and \\(\\mathrm{H_2SO_4}\\) at 273 to 283 K gives m-nitrobenzaldehyde.\n" +
        "- Benzoic acid gives m-nitrobenzoic acid with the same mixture, and m-bromobenzoic acid with \\(\\mathrm{Br_2/FeBr_3}\\).\n" +
        "- Carboxylic acids do not give Friel-Crafts reactions.",
      formula: {
        label: "Meta product",
        latex: "\\mathrm{C_6H_5CHO\\xrightarrow{HNO_3/H_2SO_4}}m\\mathrm{{-}O_2NC_6H_4CHO}",
      },
      authoredExample: {
        prompt: "What does acetophenone give with conc. nitric and sulphuric acids?",
        steps: [
          "The group with C=O directs to meta.",
        ],
        answer: "m-Nitroacetophenone",
      },
      selfCheckExample: {
        prompt: "Which reacts faster in nitration: benzene or benzaldehyde?",
        steps: [
          "CHO takes electrons from the ring.",
        ],
        answer: "Benzene",
      },
      practiceSet: [
        { prompt: "Position directed by COOH?", answer: "meta" },
        { prompt: "Is CHO activating or deactivating?", answer: "deactivating" },
        { prompt: "Benzoic acid with bromine and iron bromide gives?", answer: "m-bromobenzoic acid" },
        { prompt: "Does benzoic acid give the Friel-Crafts reaction?", answer: "no" },
      ],
      pyqExampleId: "4fa3d684-18f1-437e-ac90-64dabcdbf640",
      traps: [
        {
          title: "Oxidation is not the main reaction",
          body: "At low temperature the acid mixture puts a nitro group on the ring. Benzoic acid is printed as a wrong option.",
        },
        {
          title: "Ortho or para",
          body: "Those positions belong to groups that give electrons, such as OH and CH3. CHO does the opposite.",
        },
      ],
    },
  ],
};
