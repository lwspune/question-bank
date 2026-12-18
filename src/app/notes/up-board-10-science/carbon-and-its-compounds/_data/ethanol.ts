import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CC_ETHANOL_NOTE: SubtopicNote = {
  subtopicName: "Ethanol and Ethanoic Acid",
  title: "Ethanol and Ethanoic Acid",
  oneLineDefinition:
    "The reactions of ethanol (with sodium, with hot concentrated sulphuric acid, with oxidising agents) and of ethanoic acid (with bases, carbonates and ethanol), plus esterification and saponification.",
  whyItMatters:
    "17 questions, most of them \"what happens when\" equations. Ethanol's reactions and ethanoic acid's come in both years, sometimes as \"write three chemical properties\". Saponification was a short note in 2025 and 2026, and three MCQs asked the gas from ethanol and sodium, ethanol's functional group and the acid in vinegar.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utscc-ethanol",
      name: "Ethanol and its reactions",
      intuition:
        "Ethanol is the alcohol in medicines and the fuel added to petrol. Its -OH group is where everything happens: sodium pulls hydrogen off it, hot acid pulls water out of it, and oxidising agents turn it into an acid.",
      definition:
        "- **Ethanol** (ethyl alcohol), C₂H₅OH: functional group **-OH**. A colourless liquid, soluble in water, used in medicines (tincture of iodine, cough syrups) and as a fuel.\n" +
        "- **With sodium:** sodium ethoxide and **hydrogen gas** form.\n" +
        "- **Dehydration:** heated at **443 K with excess concentrated sulphuric acid**, ethanol loses water and gives **ethene**. The acid is a dehydrating agent.\n" +
        "- **Oxidation:** alkaline KMnO₄ or acidified K₂Cr₂O₇ on heating changes it to ethanoic acid.\n" +
        "- **Combustion:** \\(\\text{C}_2\\text{H}_5\\text{OH} + 3\\text{O}_2 \\rightarrow 2\\text{CO}_2 + 3\\text{H}_2\\text{O}\\) + heat and light.",
      table: {
        columns: ["Reaction", "Equation"],
        rows: [
          { cells: ["With sodium", "2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂"] },
          { cells: ["Dehydration (conc. H₂SO₄, 443 K)", "CH₃CH₂OH → CH₂=CH₂ + H₂O"] },
          { cells: ["Oxidation (alkaline KMnO₄, heat)", "CH₃CH₂OH + 2[O] → CH₃COOH + H₂O"] },
          { cells: ["Combustion", "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"] },
        ],
      },
      practiceSet: [
        { prompt: "Which gas is given off when sodium is dropped into ethanol?", answer: "Hydrogen" },
        { prompt: "What does concentrated sulphuric acid do in the dehydration of ethanol?", answer: "It acts as a dehydrating agent, removing water" },
        { prompt: "What does ethanol become when heated with acidified potassium dichromate?", answer: "Ethanoic acid" },
      ],
      pyqExampleId: "f2382fbb-c2e9-4607-8037-9ecf7ac5e179",
      traps: [
        {
          title: "Ethene versus ethanoic acid",
          body: "HOT CONCENTRATED sulphuric acid removes water and gives ethene. An OXIDISING agent (KMnO₄ or K₂Cr₂O₇) gives ethanoic acid. Read which reagent the question names.",
        },
        {
          title: "Unbalanced sodium equation",
          body: "Two ethanol molecules and two sodium atoms give ONE H₂: 2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa + H₂.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscc-ethanoic",
      name: "Ethanoic acid",
      intuition:
        "Ethanoic acid is the sour taste of vinegar. It is a weak acid, but it still does what acids do: it neutralises bases and fizzes with carbonates.",
      definition:
        "- **Ethanoic acid** (acetic acid), CH₃COOH: functional group **-COOH**. A 5 to 8% solution in water is **vinegar**, used to preserve pickles.\n" +
        "- Pure ethanoic acid freezes in cold weather, so it is called **glacial acetic acid**.\n" +
        "- It is a **weak acid**: it ionises only partly, unlike hydrochloric acid.",
      table: {
        columns: ["Reaction", "Equation"],
        rows: [
          { cells: ["With a base", "CH₃COOH + NaOH → CH₃COONa + H₂O"] },
          { cells: ["With sodium carbonate", "2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂"] },
          { cells: ["With sodium hydrogencarbonate", "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂"] },
          { cells: ["With ethanol (esterification)", "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the salt formed when ethanoic acid reacts with sodium hydroxide.", answer: "Sodium ethanoate (sodium acetate)" },
        { prompt: "How would you show that the gas from ethanoic acid and sodium carbonate is carbon dioxide?", answer: "It turns lime water milky" },
        { prompt: "What is glacial acetic acid?", answer: "Pure ethanoic acid, which freezes in cold weather" },
      ],
      pyqExampleId: "3a48f0f7-32de-4207-8b51-e7a5e79a10be",
      traps: [
        {
          title: "Vinegar and alcohol confused",
          body: "Vinegar contains ethanoic acid, CH₃COOH, not ethanol, C₂H₅OH. The MCQ offers both.",
        },
        {
          title: "Carbonate equation half balanced",
          body: "Sodium carbonate needs TWO molecules of ethanoic acid: 2CH₃COOH + Na₂CO₃. Sodium hydrogencarbonate needs one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscc-esters",
      name: "Esterification and saponification",
      intuition:
        "An acid and an alcohol join, giving off water, to make an ester with a fruity smell. Saponification runs the other way with an alkali: it breaks the ester back into an alcohol and a salt, and when the ester is a fat, that salt is soap.",
      definition:
        "- **Esterification:** a carboxylic acid reacts with an alcohol, with a few drops of **concentrated sulphuric acid as catalyst**, to give a sweet-smelling **ester** and water. Esters are used in perfumes and flavours.\n" +
        "- **Saponification:** an ester heated with an alkali such as sodium hydroxide gives back the alcohol and the **sodium salt of the acid**: \\(\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\rightarrow \\text{C}_2\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COONa}\\).\n" +
        "- Soap is made this way: oils and fats (esters of long-chain fatty acids) are heated with sodium hydroxide, and the sodium salts of the fatty acids are soap. Hence the name (sapo means soap).",
      formula: {
        label: "Esterification",
        latex: "\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOCH}_2\\text{CH}_3 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the ester formed from ethanoic acid and methanol, and name it.",
        steps: [
          "The acid loses -OH and the alcohol loses H; together they leave as water.",
          "\\(\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4} \\text{CH}_3\\text{COOCH}_3 + \\text{H}_2\\text{O}\\).",
          "The ester takes the alcohol's part first in its name: methyl ethanoate (methyl acetate).",
        ],
        answer: "CH₃COOCH₃, methyl ethanoate",
      },
      practiceSet: [
        { prompt: "What is the role of concentrated sulphuric acid in esterification?", answer: "It is a catalyst (and absorbs the water formed)" },
        { prompt: "What are the products when ethyl ethanoate is heated with sodium hydroxide?", answer: "Ethanol and sodium ethanoate" },
        { prompt: "Name the reaction used to make soap.", answer: "Saponification" },
      ],
      pyqExampleId: "7c12fd79-8496-4aa3-8a11-cab1bcbb3c59",
      traps: [
        {
          title: "Esterification and saponification swapped",
          body: "ESTERIFICATION makes an ester (acid + alcohol, with an acid catalyst). SAPONIFICATION breaks an ester (with an alkali) and makes soap from fats.",
        },
        {
          title: "Water left out",
          body: "Esterification gives water as well as the ester. Without H₂O the equation does not balance.",
        },
      ],
    },
  ],
};
