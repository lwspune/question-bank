import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AP_COMMERCIAL_NOTE: SubtopicNote = {
  subtopicName: "Some Commercially Important Alcohols",
  title: "Methanol and Ethanol: Manufacture, Fermentation and Uses",
  oneLineDefinition:
    "How methanol is made from carbon monoxide and hydrogen (and once from wood), how ethanol is made by fermenting sugar with yeast, why methanol is a poison, and what each alcohol is used for.",
  whyItMatters:
    "9 questions, all from UP Board papers of 2023, 2024 and 2025. The board asks short notes: ethanol by fermentation of sugar or molasses (2023, 2024, 2025), the industrial preparation of methanol (2023, 2024), methanol from pyroligneous acid (2023) and the uses of ethanol (2024). A 2023 long answer joined the manufacture of ethanol to the mechanism of its dehydration, and in 2026 a question on the classes of alcohols also asked which enzyme turns glucose into ethanol.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcap-methanol",
      name: "Methanol: wood spirit, water gas and why it is a poison",
      intuition:
        "Methanol was first got by heating wood without air, so it is called wood spirit. Today it is built from two small molecules, carbon monoxide and hydrogen, over a catalyst at high temperature and pressure. In the body it is oxidised to methanal and then methanoic acid, which is why a small amount can blind a person.",
      definition:
        "- **Old method:** destructive distillation of wood. The watery liquid it gives (pyroligneous acid) holds ethanoic acid, a little methanol and some acetone. Lime turns the ethanoic acid into non-volatile calcium acetate; distillation then gives methanol with acetone, and fractional distillation separates them. The NCERT book names only the destructive distillation of wood; the pyroligneous acid steps were asked in 2023.\n" +
        "- **Today:** catalytic hydrogenation of carbon monoxide at high pressure and temperature over a ZnO-Cr₂O₃ catalyst: \\(\\text{CO} + 2\\,\\text{H}_2 \\xrightarrow{\\text{ZnO-Cr}_2\\text{O}_3,\\ 573\\text{ to }673\\ \\text{K},\\ 200\\text{ to }300\\ \\text{atm}} \\text{CH}_3\\text{OH}\\). The CO and H₂ come from water gas with extra hydrogen added.\n" +
        "- **Properties:** a colourless liquid, boiling point 337 K, highly poisonous. Even a small amount can cause blindness; a large amount can kill.\n" +
        "- **In the body:** methanol is oxidised first to methanal and then to methanoic acid. A patient is given diluted ethanol through a drip: the enzyme is kept busy with ethanol, which gives the kidneys time to remove the methanol.\n" +
        "- **Uses:** a solvent for paints and varnishes, and chiefly the making of methanal (formaldehyde).",
      table: {
        columns: ["Point", "Methanol", "Ethanol"],
        rows: [
          {
            cells: ["Old source", "Destructive distillation of wood (wood spirit)", "Fermentation of sugars"],
            pyqExampleId: "81800bd1-5fc4-4ae1-95a9-25a832528af3",
            noteAmber: "Board 2023 asked for methanol from pyroligneous acid.",
          },
          {
            cells: ["Main modern source", "CO and H₂ over ZnO-Cr₂O₃ at high temperature and pressure", "Fermentation of molasses, and hydration of ethene"],
            pyqExampleId: "aa389629-a985-4a84-93b3-40ce65982983",
            noteAmber: "Board 2023 and 2024 asked for the industrial preparation of methanol.",
          },
          { cells: ["Boiling point", "337 K", "351 K"] },
          { cells: ["Effect on the body", "Highly poisonous: blindness, even death", "Acts on the central nervous system; large amounts can be fatal"] },
          { cells: ["Main uses", "Solvent for paints and varnishes; making formaldehyde", "Solvent in the paint industry; making other carbon compounds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a person poisoned by methanol given diluted ethanol through a drip?",
        steps: [
          "In the body methanol becomes methanal and then methanoic acid, which can cause blindness.",
          "Ethanol keeps the oxidising enzyme busy, so less methanol is oxidised while the kidneys pass it out.",
        ],
        answer: "Ethanol swamps the enzyme and gives the kidneys time to excrete the methanol",
      },
      practiceSet: [
        { prompt: "Why is methanol called wood spirit?", answer: "It was first obtained by the destructive distillation of wood" },
        { prompt: "Name the catalyst used to make methanol from carbon monoxide and hydrogen.", answer: "ZnO-Cr₂O₃ (zinc oxide with chromium(III) oxide)" },
        { prompt: "What is methanol chiefly used to make?", answer: "Methanal (formaldehyde)" },
      ],
      pyqExampleId: "5f673dc2-a0a9-4dd8-b48b-d3cef424df73",
      traps: [
        {
          title: "One molecule of hydrogen",
          body: "Methanol, CH₃OH, has four hydrogen atoms, so one CO needs two H₂. Write CO + 2H₂, not CO + H₂.",
        },
        {
          title: "Mixing up the two poisons",
          body: "Methanol is the alcohol that causes blindness. Ethanol is the antidote given in methanol poisoning, though it too is harmful in large amounts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcap-ethanol",
      name: "Ethanol by fermentation",
      intuition:
        "Yeast is a living cell that breaks sugar down to get energy when there is no air, and ethanol and carbon dioxide are what it leaves behind. Two enzymes do the work: invertase splits cane sugar into two smaller sugars, and zymase turns those into ethanol. Air must be kept out, or the ethanol is oxidised on to vinegar.",
      definition:
        "- **Raw material:** the sugar in molasses, sugarcane or fruits such as grapes.\n" +
        "- **Invertase** converts sucrose into glucose and fructose (both C₆H₁₂O₆).\n" +
        "- **Zymase**, found in yeast, ferments glucose and fructose into ethanol and carbon dioxide.\n" +
        "- Fermentation is **anaerobic** (no air), and CO₂ is given off. If air gets in, oxygen oxidises ethanol to ethanoic acid, which spoils the taste of alcoholic drinks.\n" +
        "- Zymase stops working once the alcohol formed goes above 14 percent.\n" +
        "- In wine making, grapes supply both the sugar and the yeast, which grows on their skin; crushing brings the two together.\n" +
        "- **Denatured alcohol:** commercial ethanol is made unfit for drinking by adding copper sulphate (colour) and pyridine (a foul smell).\n" +
        "- Ethanol is a colourless liquid, boiling point 351 K. Large amounts are also made by the hydration of ethene.",
      formula: {
        label: "Fermentation of sucrose",
        latex: "\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{invertase}} \\underbrace{\\text{C}_6\\text{H}_{12}\\text{O}_6}_{\\text{glucose}} + \\underbrace{\\text{C}_6\\text{H}_{12}\\text{O}_6}_{\\text{fructose}}, \\qquad \\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{zymase}} 2\\,\\text{C}_2\\text{H}_5\\text{OH} + 2\\,\\text{CO}_2",
      },
      authoredExample: {
        prompt: "What is the largest mass of ethanol that 180 g of glucose can give on fermentation, and what mass of CO₂ is released with it? (C = 12, H = 1, O = 16)",
        steps: [
          "Given: 180 g of glucose. Molar mass of C₆H₁₂O₆ = 72 + 12 + 96 = 180 g/mol, so this is 1 mol.",
          "Equation: \\(\\text{C}_6\\text{H}_{12}\\text{O}_6 \\rightarrow 2\\,\\text{C}_2\\text{H}_5\\text{OH} + 2\\,\\text{CO}_2\\): 1 mol of glucose gives 2 mol of ethanol and 2 mol of CO₂.",
          "Ethanol: 2 mol × 46 g/mol = 92 g. Carbon dioxide: 2 mol × 44 g/mol = 88 g.",
          "Check: 92 g + 88 g = 180 g, the mass of glucose taken.",
        ],
        answer: "92 g of ethanol and 88 g of CO₂",
      },
      selfCheckExample: {
        prompt: "What is denatured alcohol, and why is it made?",
        steps: [
          "Commercial ethanol is mixed with copper sulphate, which colours it, and pyridine, which gives it a foul smell.",
          "This makes it unfit for drinking, so it can be sold for industrial use.",
        ],
        answer: "Ethanol made undrinkable with copper sulphate and pyridine",
      },
      practiceSet: [
        { prompt: "Name the enzyme that converts sucrose into glucose and fructose.", answer: "Invertase" },
        { prompt: "Why is air kept out of a fermentation vessel?", answer: "Oxygen would oxidise the ethanol to ethanoic acid" },
        { prompt: "Above what percentage of alcohol does zymase stop working?", answer: "About 14 percent" },
      ],
      pyqExampleId: "644e1485-e371-4d57-9030-ebbf1f420c80",
      traps: [
        {
          title: "Swapping the two enzymes",
          body: "Invertase acts first and only splits sucrose. Zymase, from yeast, turns glucose and fructose into ethanol. Put each name over its own arrow.",
        },
        {
          title: "An unbalanced fermentation equation",
          body: "One glucose gives two ethanol and two CO₂. Writing C₆H₁₂O₆ giving C₂H₅OH + CO₂ loses the equation mark.",
        },
        {
          title: "A short note with no condition",
          body: "A note on fermentation needs the conditions as well as the equations: yeast, no air, CO₂ given off, and the alcohol limit of about 14 percent.",
        },
      ],
    },
  ],
};
