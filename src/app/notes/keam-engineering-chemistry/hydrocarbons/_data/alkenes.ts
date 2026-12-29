import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_HC_ALKENES_NOTE: SubtopicNote = {
  subtopicName: "Alkenes and Alkynes",
  title: "Alkenes and Alkynes",
  oneLineDefinition:
    "Adding hydrogen with the right catalyst, and breaking a double bond with ozone or permanganate.",
  whyItMatters:
    "15 questions: 7 from KEAM Pharmacy and 8 from KEAM Engineering (4 of them MODERATE). Work backwards from the products.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kechc-hydrogen",
      name: "Hydrogenation and choice of catalyst",
      intuition:
        "Hydrogen adds to a double or triple bond on a metal surface. A weakened catalyst stops at the alkene.",
      definition:
        "- \\(\\mathrm{Pt}\\), \\(\\mathrm{Pd}\\) or \\(\\mathrm{Ni}\\) (finely divided): alkene or alkyne to alkane.\n" +
        "- **Lindlar's catalyst** (partly poisoned \\(\\mathrm{Pd}\\)): alkyne to **cis**-alkene.\n" +
        "- **Na in liquid \\(\\mathrm{NH_3}\\)**: alkyne to **trans**-alkene.\n" +
        "- The carbon skeleton does not change.\n" +
        "- Addition of hydrogen halides: \\(\\mathrm{HI}>\\mathrm{HBr}>\\mathrm{HCl}\\).\n" +
        "- Alcoholic KOH makes an alkene from an alkyl halide, aqueous KOH an alcohol.",
      visualizationSlug: "cet-alkyne-reduction",
      formula: {
        label: "Partial reduction",
        latex: "R{-}C\\equiv C{-}R\\xrightarrow{\\text{Lindlar}}\\text{cis-}R{-}CH{=}CH{-}R",
      },
      authoredExample: {
        prompt: "How do you make trans-but-2-ene from but-2-yne?",
        steps: [
          "The trans form needs the two hydrogens on opposite sides.",
        ],
        answer: "Sodium in liquid ammonia",
      },
      selfCheckExample: {
        prompt: "Which alkane forms when 2,3-dimethylbut-2-ene takes up hydrogen?",
        steps: [
          "Keep the skeleton and remove the double bond.",
        ],
        answer: "2,3-dimethylbutane",
      },
      practiceSet: [
        { prompt: "Lindlar product: cis or trans?", answer: "cis" },
        { prompt: "Is iron a usual hydrogenation catalyst for alkenes?", answer: "no" },
        { prompt: "Moles of \\(\\mathrm{H_2}\\) to change one mole of ethyne into ethane?", answer: "2" },
        { prompt: "Alkane from 3-methylbut-1-ene?", answer: "2-methylbutane" },
      ],
      pyqExampleId: "e740c86a-93be-42a0-95b1-6c99e35ead20",
      traps: [
        {
          title: "Alkene to alkane is not Lindlar",
          body: "Lindlar's catalyst is used when a triple bond becomes a double bond. Look for the triple bond in the options.",
        },
        {
          title: "Order of hydrogen halides",
          body: "\\(\\mathrm{HI}\\) is the fastest. The reversed order appears as a false statement.",
        },
        {
          title: "An alkyne in the list",
          body: "3-Methylbut-1-yne also gives 2-methylbutane with enough hydrogen. KEAM's key counts only the three alkenes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kechc-cleave",
      name: "Ozonolysis and oxidative cleavage",
      intuition:
        "The double bond is cut in two, and each half gets an oxygen. So the products show where the double bond was.",
      definition:
        "- Ozone, then \\(\\mathrm{Zn/H_2O}\\): \\(\\mathrm{R_2C=CR_2}\\rightarrow \\mathrm{2R_2C=O}\\).\n" +
        "- To go back: remove the O atoms and join the two carbons with a double bond.\n" +
        "- Acidic \\(\\mathrm{KMnO_4}\\) goes further: \\(\\mathrm{=CHR}\\) gives \\(\\mathrm{RCOOH}\\), \\(\\mathrm{=CR_2}\\) gives a ketone, \\(\\mathrm{=CH_2}\\) gives \\(\\mathrm{CO_2}\\).\n" +
        "- Two moles of one product mean a symmetrical alkene.",
      formula: {
        label: "Ozonolysis",
        latex: "R_2C{=}CR'_2\\xrightarrow[Zn,H_2O]{O_3}R_2C{=}O+R'_2C{=}O",
      },
      authoredExample: {
        prompt: "An alkene gives propanone and ethanal on ozonolysis. Name it.",
        steps: [
          "Join \\(\\mathrm{(CH_3)_2C=}\\) and \\(\\mathrm{=CHCH_3}\\).",
        ],
        answer: "2-methylbut-2-ene",
      },
      selfCheckExample: {
        prompt: "Which acids form when hex-2-ene is oxidised with acidic \\(\\mathrm{KMnO_4}\\)?",
        steps: [
          "It is cut between C2 and C3, into two and four carbons.",
        ],
        answer: "Ethanoic acid and butanoic acid",
      },
      practiceSet: [
        { prompt: "Ozonolysis product of ethene?", answer: "methanal" },
        { prompt: "Alkene that gives only propanone?", answer: "2,3-dimethylbut-2-ene" },
        { prompt: "Ozonolysis of but-2-ene?", answer: "ethanal" },
        { prompt: "\\(\\mathrm{=CH_2}\\) end with acidic permanganate gives?", answer: "\\(\\mathrm{CO_2}\\)" },
      ],
      pyqExampleId: "adddaf3f-1fc1-4d7a-b60b-043ebf09432c",
      traps: [
        {
          title: "Naming the longest chain",
          body: "The chain must contain the double bond. After joining pentan-3-one and methanal that chain has four carbons, with an ethyl branch.",
        },
        {
          title: "It does show the position",
          body: "Finding the position of the double bond is the main use of ozonolysis. The statement that it cannot is false.",
        },
        {
          title: "Numbering",
          body: "The double bond takes the lowest number. One KEAM answer is printed as 4-ethylhex-3-ene; by the rules it is 3-ethylhex-3-ene.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kechc-acid",
      name: "Acidity of alkynes",
      intuition:
        "An sp carbon holds its electrons close, so the hydrogen on it can leave as a proton. Only a hydrogen at the end of a triple bond does this.",
      definition:
        "- Acid strength: ethyne > ethene > ethane, as the \\(s\\) character falls from 50% to 33% and 25%.\n" +
        "- Ethyne > propyne > but-2-yne. But-2-yne has no hydrogen on the triple bond carbon.\n" +
        "- With Na or \\(\\mathrm{NaNH_2}\\): \\(\\mathrm{HC\\equiv CH}\\) gives \\(\\mathrm{HC\\equiv C^-Na^+}\\), and with excess sodium \\(\\mathrm{Na^+C^-\\equiv C^-Na^+}\\).\n" +
        "- Alkanes and alkenes do not react with sodium in this way, so this separates them from terminal alkynes.",
      formula: {
        label: "With excess sodium",
        latex: "\\mathrm{HC\\equiv CH+2Na\\rightarrow NaC\\equiv CNa+H_2}",
      },
      authoredExample: {
        prompt: "Does but-1-yne react with sodamide?",
        steps: [
          "It has one hydrogen on the triple bond carbon.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Which is more acidic: ethene or ethyne?",
        steps: [
          "Compare the \\(s\\) character of carbon.",
        ],
        answer: "Ethyne",
      },
      practiceSet: [
        { prompt: "s character of an sp carbon?", answer: "50%" },
        { prompt: "Does but-2-yne react with sodium?", answer: "no" },
        { prompt: "Gas given off by ethyne and sodium?", answer: "hydrogen" },
        { prompt: "More acidic: ethyne or propyne?", answer: "ethyne" },
      ],
      pyqExampleId: "2dacaef8-6ded-427f-ba59-70967aa85312",
      traps: [
        {
          title: "Position of the triple bond",
          body: "But-1-yne is acidic and but-2-yne is not. Draw the end of the chain first.",
        },
        {
          title: "Methyl lowers the acidity",
          body: "The CH3 group pushes electrons towards the triple bond, so propyne is weaker than ethyne.",
        },
      ],
    },
  ],
};
