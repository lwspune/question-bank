import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AD_PREPARE_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Aldehydes and Ketones",
  title: "Preparation of Aldehydes and Ketones",
  oneLineDefinition:
    "Name reactions that give aldehydes, benzaldehyde from toluene, and IUPAC names.",
  whyItMatters:
    "12 questions: 6 from KEAM Pharmacy and 6 from KEAM Engineering (3 from 2025). The same question on benzoyl chloride came twice.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecad-make",
      name: "Name reactions for aldehydes",
      intuition:
        "An aldehyde is easily oxidised or reduced further. Each of these methods has a trick to stop at the right point.",
      definition:
        "- **Rosenmund**: \\(\\mathrm{RCOCl}\\) with \\(\\mathrm{H_2}\\) and \\(\\mathrm{Pd/BaSO_4}\\).\n" +
        "- **Stephen**: \\(\\mathrm{RCN}\\) with \\(\\mathrm{SnCl_2/HCl}\\), then water. DIBAL-H also works for nitriles and esters.\n" +
        "- **Etard**: toluene with chromyl chloride \\(\\mathrm{CrO_2Cl_2}\\).\n" +
        "- Toluene with \\(\\mathrm{CrO_3}\\) in acetic anhydride: first benzylidene diacetate, then benzaldehyde.\n" +
        "- **Gattermann-Koch**: benzene with CO and HCl, anhydrous \\(\\mathrm{AlCl_3}\\).\n" +
        "- **Commercial**: toluene with \\(\\mathrm{Cl_2}\\) in light to \\(\\mathrm{C_6H_5CHCl_2}\\), then water at 373 K.\n" +
        "- Ozonolysis: but-2-ene gives ethanal.",
      formula: {
        label: "Rosenmund reduction",
        latex: "RCOCl+H_2\\xrightarrow{Pd/BaSO_4}RCHO+HCl",
      },
      authoredExample: {
        prompt: "How can ethanenitrile be changed into ethanal?",
        steps: [
          "\\(\\mathrm{SnCl_2}\\) with HCl gives an imine salt.",
          "Water turns the imine into the aldehyde.",
        ],
        answer: "Stephen reaction",
      },
      selfCheckExample: {
        prompt: "Which reaction changes benzene directly into benzaldehyde?",
        steps: [
          "CO and HCl supply the \\(\\mathrm{-CHO}\\) group.",
        ],
        answer: "Gattermann-Koch reaction",
      },
      practiceSet: [
        { prompt: "Reagent of the Etard reaction?", answer: "chromyl chloride" },
        { prompt: "Role of \\(\\mathrm{BaSO_4}\\) in the Rosenmund reaction?", answer: "weakens the catalyst" },
        { prompt: "Starting compound for the Stephen reaction?", answer: "a nitrile" },
        { prompt: "Product of propene ozonolysis besides methanal?", answer: "ethanal" },
      ],
      pyqExampleId: "cd2582d6-8710-4187-a94e-6d49bef800c3",
      traps: [
        {
          title: "Four German names",
          body: "Rosenmund starts from an acid chloride, Stephen from a nitrile, Etard from toluene, Gattermann-Koch from benzene. Match the starting compound first.",
        },
        {
          title: "Laboratory or industry",
          body: "All five methods in one list gave benzaldehyde. Only side chain chlorination is the commercial one.",
        },
        {
          title: "Gattermann with and without Koch",
          body: "Gattermann alone is about diazonium salts with copper. Gattermann-Koch makes an aldehyde.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecad-name",
      name: "IUPAC names",
      intuition:
        "The carbonyl group is the main group here, so the chain is numbered from the end nearer to it.",
      definition:
        "- Aldehyde: -al, always C1. Ketone: -one with its number. Acid: -oic acid.\n" +
        "- On a ring: carbaldehyde, carboxylic acid.\n" +
        "- **Mesityl oxide** is made from two molecules of acetone.\n" +
        "- Common names: acetophenone (1-phenylethanone), benzophenone (diphenylmethanone), acetone (propanone).\n" +
        "- Dioic acids: oxalic 2 carbons, malonic 3, succinic 4, glutaric 5, adipic 6.",
      visualizationSlug: "carb-functional-groups",
      formula: {
        label: "From acetone to mesityl oxide",
        latex: "2(CH_3)_2CO\\xrightarrow{-H_2O}(CH_3)_2C{=}CHCOCH_3",
      },
      authoredExample: {
        prompt: "Name \\(\\mathrm{CH_3-CO-CH_2-CH(CH_3)-CH_3}\\).",
        steps: [
          "Five carbons. The C=O is C2 from the left and C4 from the right.",
        ],
        answer: "4-methylpentan-2-one",
      },
      selfCheckExample: {
        prompt: "Name \\(\\mathrm{CH_3-CH=CH-CHO}\\).",
        steps: [
          "The aldehyde carbon is C1.",
        ],
        answer: "But-2-enal",
      },
      practiceSet: [
        { prompt: "IUPAC name of adipic acid?", answer: "hexanedioic acid" },
        { prompt: "IUPAC name of formic acid?", answer: "methanoic acid" },
        { prompt: "Common name of 1-phenylethanone?", answer: "acetophenone" },
        { prompt: "Carbons in succinic acid?", answer: "4" },
      ],
      pyqExampleId: "4d649690-f171-4585-baf8-03e5beb73764",
      traps: [
        {
          title: "Double bond or carbonyl first",
          body: "The carbonyl group gets the lower number, even if the double bond then has a higher one.",
        },
        {
          title: "Same structure, other end",
          body: "2-methylpent-2-en-4-one describes the same compound but breaks the rule. Names of this kind are the usual wrong options.",
        },
      ],
    },
  ],
};
