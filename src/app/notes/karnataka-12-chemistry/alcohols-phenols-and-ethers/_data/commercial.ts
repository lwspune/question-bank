import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_AP_COMMERCIAL_NOTE: SubtopicNote = {
  subtopicName: "Some Commercially Important Alcohols",
  title: "Methanol and Ethanol in Industry: Fermentation, Invertase and Zymase",
  oneLineDefinition:
    "Methanol (wood spirit) is now made from carbon monoxide and hydrogen over ZnO-Cr₂O₃; ethanol is made by fermenting sugars, which invertase splits into glucose and fructose and zymase from yeast turns into ethanol and carbon dioxide.",
  whyItMatters:
    "1 question, from 2024: a one-mark MCQ that asked which enzyme turns glucose into ethanol, with invertase, maltase and sucrase as the other options. Knowing which enzyme does which step is the whole question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacap-fermentation",
      name: "Making methanol and ethanol on a large scale",
      intuition:
        "Ethanol from sugar is a two-enzyme job. The sugar in molasses is too big for the yeast to use at once, so one enzyme first cuts it into two smaller sugars; a second enzyme, from yeast, then breaks each small sugar into ethanol and carbon dioxide.",
      definition:
        "- **Methanol, CH₃OH (wood spirit):** once made by the destructive distillation of wood; now by catalytic hydrogenation of carbon monoxide at high pressure and temperature over a **ZnO-Cr₂O₃** catalyst: \\(\\text{CO} + 2\\text{H}_2 \\xrightarrow{\\text{ZnO-Cr}_2\\text{O}_3} \\text{CH}_3\\text{OH}\\).\n" +
        "- Methanol is poisonous: the body oxidises it to methanal and then methanoic acid, which can cause blindness and death. A poisoned patient is given diluted ethanol through a drip.\n" +
        "- **Ethanol, C₂H₅OH, by fermentation:** the sugar in molasses, sugarcane or fruits such as grapes is split into glucose and fructose by the enzyme **invertase**.\n" +
        "- Glucose and fructose are then fermented by **zymase**, an enzyme found in **yeast**, to ethanol and carbon dioxide. Air is kept out (anaerobic conditions).\n" +
        "- Zymase stops working once the alcohol passes about 14 percent. If air gets in, its oxygen oxidises ethanol to ethanoic acid and spoils the taste.\n" +
        "- Ethanol is a colourless liquid, boiling point 351 K, used as a solvent in the paint industry. Commercial alcohol is **denatured** with copper sulphate (colour) and pyridine (foul smell) so that nobody drinks it.",
      formula: {
        label: "The two fermentation steps",
        latex:
          "\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{invertase}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{C}_6\\text{H}_{12}\\text{O}_6;\\quad \\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{zymase}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2",
        symbols: [
          { symbol: "\\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}\\)", meaning: "sucrose, the sugar in molasses and sugarcane" },
          { symbol: "\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\)", meaning: "glucose and fructose, which share this formula" },
        ],
      },
      authoredExample: {
        prompt:
          "342 g of sucrose is fully fermented. Find the mass of ethanol formed and the mass of carbon dioxide given off. (C = 12, H = 1, O = 16)",
        steps: [
          "Given: 342 g of sucrose, C₁₂H₂₂O₁₁. Molar mass = 12(12) + 22(1) + 11(16) = 144 + 22 + 176 = 342 g/mol, so this is 1 mol.",
          "Invertase: 1 mol of sucrose gives 1 mol of glucose and 1 mol of fructose, 2 mol of C₆H₁₂O₆ in all.",
          "Zymase: each mole of C₆H₁₂O₆ gives 2 mol of C₂H₅OH and 2 mol of CO₂, so 2 mol give 4 mol of each.",
          "Ethanol (46 g/mol): 4 mol × 46 g/mol = 184 g. Carbon dioxide (44 g/mol): 4 mol × 44 g/mol = 176 g.",
        ],
        answer: "184 g of ethanol and 176 g of carbon dioxide",
      },
      selfCheckExample: {
        prompt: "Write the equation for the modern manufacture of methanol and name its catalyst.",
        steps: [
          "Carbon monoxide is hydrogenated: one CO takes two H₂.",
          "\\(\\text{CO} + 2\\text{H}_2 \\xrightarrow{\\text{ZnO-Cr}_2\\text{O}_3,\\ \\text{high pressure and temperature}} \\text{CH}_3\\text{OH}\\)",
        ],
        answer: "CO + 2H₂ gives CH₃OH, over a ZnO-Cr₂O₃ catalyst",
      },
      practiceSet: [
        { prompt: "Which enzyme splits the sugar of molasses into glucose and fructose?", answer: "Invertase" },
        { prompt: "Into which two compounds, one after the other, does the body oxidise methanol?", answer: "Methanal, then methanoic acid" },
        { prompt: "Name three sources of the sugar used to make ethanol by fermentation.", answer: "Molasses, sugarcane and fruits such as grapes" },
        { prompt: "What is the boiling point of ethanol?", answer: "351 K" },
      ],
      pyqExampleId: "83da61bc-9856-4400-90c1-02e21996fc86",
      traps: [
        {
          title: "Invertase and zymase swapped",
          body: "Invertase only splits the big sugar into glucose and fructose. ZYMASE, from yeast, turns glucose into ethanol and CO₂. Maltase and sucrase in the options act on other sugars.",
        },
        {
          title: "Fermentation equation written 1 : 1",
          body: "One glucose gives TWO ethanol and TWO CO₂: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6 \\rightarrow 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2\\). Check the carbons: 6 on each side.",
        },
        {
          title: "Wood spirit taken for ethanol",
          body: "Wood spirit is METHANOL, named after its old source, the distillation of wood. Ethanol comes from fermentation.",
        },
      ],
    },
  ],
};
