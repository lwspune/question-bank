import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_HC_ALKYNES_NOTE: SubtopicNote = {
  subtopicName: "Alkynes and Aromatic Species",
  title: "Alkynes and Aromatic Species",
  oneLineDefinition:
    "Water on a triple bond, ethene to benzene, and the test for an aromatic ring.",
  whyItMatters:
    "3 questions, 2 of them from 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcchc-hydration",
      name: "Hydration of alkynes",
      intuition:
        "Water adds to the triple bond and first gives an alcohol on a double bond. This enol is not stable and turns into a carbonyl compound.",
      definition:
        "- Reagent: dilute \\(\\mathrm{H_2SO_4}\\) with \\(\\mathrm{Hg^{2+}}\\) at 333 K.\n" +
        "- Water adds by Markovnikov's rule, then **enol to keto**.\n" +
        "- **Ethyne gives ethanal.** Every other alkyne gives a **ketone**.\n" +
        "- Terminal alkynes are weakly acidic: they react with Na and with \\(\\mathrm{NaNH_2}\\).",
      formula: {
        label: "From a terminal alkyne",
        latex: "\\mathrm{RC\\equiv CH+H_2O\\ \\xrightarrow{Hg^{2+},\\,H^+}\\ RCOCH_3}",
      },
      authoredExample: {
        prompt: "What does propyne give with dilute sulphuric acid and mercury(II) ions?",
        steps: [
          "OH goes to C-2, the carbon with no H.",
          "The enol changes into a ketone.",
        ],
        answer: "Propanone",
      },
      selfCheckExample: {
        prompt: "Which alkyne gives ethanal?",
        steps: [
          "The product has two carbons.",
        ],
        answer: "Ethyne",
      },
      practiceSet: [
        { prompt: "But-1-yne gives?", answer: "butan-2-one" },
        { prompt: "But-2-yne gives?", answer: "butan-2-one" },
        { prompt: "Name of an OH on a double-bonded carbon?", answer: "enol" },
        { prompt: "Ion used as the catalyst?", answer: "\\(\\mathrm{Hg^{2+}}\\)" },
      ],
      pyqExampleId: "7cbb0b2e-acd1-4d6f-bd7b-5120c612d4f9",
      traps: [
        {
          title: "Expecting an aldehyde",
          body: "Only ethyne gives an aldehyde. From but-1-yne the oxygen goes to C-2, so the product is a ketone.",
        },
        {
          title: "Stopping at the enol",
          body: "The alcohol with a C=C is formed first but it does not stay. The final product has a C=O group.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcchc-route",
      name: "From ethene to benzene",
      intuition:
        "Each step has its own job: add two bromines, take out HBr, take out another HBr, then join three molecules in a ring.",
      definition:
        "- \\(\\mathrm{Br_2}\\) adds to \\(\\mathrm{C=C}\\): 1,2-dibromoethane, a **vicinal** dihalide.\n" +
        "- **Alcoholic KOH** removes one HBr: vinyl bromide.\n" +
        "- **\\(\\mathrm{NaNH_2}\\)** removes the second HBr: ethyne. Alcoholic KOH is too weak for this step.\n" +
        "- **Red hot iron tube**, 873 K: 3 \\(\\mathrm{C_2H_2}\\) join to give benzene.\n" +
        "- \\(\\mathrm{CaC_2}+\\mathrm{2H_2O}\\rightarrow \\mathrm{C_2H_2}+\\mathrm{Ca(OH)_2}\\) is another way to ethyne.",
      formula: {
        label: "Last step",
        latex: "\\mathrm{3\\,C_2H_2\\ \\xrightarrow[873\\,K]{\\text{red hot Fe}}\\ C_6H_6}",
      },
      authoredExample: {
        prompt: "How many moles of ethyne are needed for 39 g of benzene?",
        steps: [
          "\\(\\dfrac{39}{78}=0.5\\) mol of benzene.",
          "\\(3\\times0.5\\).",
        ],
        answer: "1.5 mol",
      },
      selfCheckExample: {
        prompt: "Propyne is passed through a red hot iron tube. How many carbon atoms does the aromatic product have?",
        steps: [
          "\\(3\\times3\\).",
        ],
        answer: "9 (mesitylene)",
      },
      practiceSet: [
        { prompt: "Reagent for ethene to 1,2-dibromoethane?", answer: "bromine" },
        { prompt: "Reagent for vinyl bromide to ethyne?", answer: "\\(\\mathrm{NaNH_2}\\)" },
        { prompt: "Gas from calcium carbide and water?", answer: "ethyne" },
        { prompt: "Type of reaction with alcoholic KOH?", answer: "elimination" },
      ],
      pyqExampleId: "15ce3aff-936d-4cfe-a3d7-df16c1176633",
      traps: [
        {
          title: "HBr in the first step",
          body: "HBr would put in one bromine only. The product shown has two, so P is \\(\\mathrm{Br_2}\\). Two options go at once.",
        },
        {
          title: "NaOH for the third step",
          body: "Vinyl bromide has a strong C-Br bond with partial double bond character. It needs the stronger base \\(\\mathrm{NaNH_2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcchc-species",
      name: "Which species are aromatic",
      intuition:
        "Test each ring one by one: is it flat, does every atom have a p orbital, and is the count 2, 6 or 10?",
      definition:
        "- Benzene: 6 pi electrons. Naphthalene: 10. Both aromatic.\n" +
        "- Cyclopentadienyl **anion**: 6, aromatic. Cyclopenta**diene**: one \\(sp^3\\) carbon, not aromatic.\n" +
        "- Cyclooctatetraene: 8 pi electrons, **tub-shaped**, not aromatic.\n" +
        "- Pyridine, pyrrole and furan: 6, aromatic.",
      formula: {
        label: "Count",
        latex: "4n+2:\\ n=0\\to2,\\ n=1\\to6,\\ n=2\\to10",
      },
      authoredExample: {
        prompt: "Pyrrole has two double bonds and a lone pair on N in the ring. Is it aromatic?",
        steps: [
          "\\(2\\times2+2=6\\).",
          "All five ring atoms have a p orbital.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Is cyclohexa-1,3-diene aromatic?",
        steps: [
          "Two of its ring carbons are \\(sp^3\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Pi electrons in naphthalene?", answer: "10" },
        { prompt: "Shape of cyclooctatetraene?", answer: "tub" },
        { prompt: "n for benzene?", answer: "1" },
        { prompt: "Hybridisation of ring atoms in an aromatic ring?", answer: "\\(sp^2\\)" },
      ],
      pyqExampleId: "ee825d1f-80fd-4fbc-818a-90889541777e",
      traps: [
        {
          title: "Double bonds all round",
          body: "Cyclooctatetraene has alternate double bonds just as benzene has, but 8 is not in the series 2, 6, 10.",
        },
        {
          title: "Diene or anion",
          body: "The two five-membered rings differ by one \\(\\mathrm{H^+}\\). Losing it turns the \\(sp^3\\) carbon into a part of the ring system.",
        },
      ],
    },
  ],
};
