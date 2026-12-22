import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CC_ETHANOL_NOTE: SubtopicNote = {
  subtopicName: "Ethanol and Ethanoic Acid",
  title: "Ethanol, Ethanoic Acid and Esters",
  oneLineDefinition:
    "Ethanol (C₂H₅OH) gives hydrogen with sodium, ethene when heated with concentrated sulphuric acid and ethanoic acid on oxidation; ethanoic acid (CH₃COOH) is a weak acid that forms salts with bases and carbonates and an ester with ethanol.",
  whyItMatters:
    "6 questions, asked in 2023, 2025 and 2026. Three are one-mark parts: the ester formed from ethanoic acid and ethanol (2023 MCQ), the acid in vinegar (2023) and the functional group of a carboxylic acid (2025). The written ones want equations: ethanol with sodium and with hot concentrated sulphuric acid (2023), esterification and the reaction with an alkali (2025), and three \"what happens when\" equations (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtscc-ethanol",
      name: "Reactions of ethanol",
      intuition:
        "Ethanol is the alcohol in medicines and spirit lamps. Its -OH group is what reacts: a metal pulls off the hydrogen, a strong acid pulls out water, and an oxidising agent turns it into an acid.",
      definition:
        "- **Ethanol** is a liquid at room temperature, a good solvent, and is used in tincture iodine, cough syrups and tonics.\n" +
        "- **With sodium:** hydrogen gas is given off and sodium ethoxide is formed: \\(2\\text{Na} + 2\\text{CH}_3\\text{CH}_2\\text{OH} \\longrightarrow 2\\text{CH}_3\\text{CH}_2\\text{O}^-\\text{Na}^+ + \\text{H}_2\\)\n" +
        "- **Dehydration:** heated at 443 K with excess concentrated sulphuric acid, ethanol loses water and gives ethene. The acid is a dehydrating agent: \\(\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{hot conc. H}_2\\text{SO}_4} \\text{CH}_2{=}\\text{CH}_2 + \\text{H}_2\\text{O}\\)\n" +
        "- **Oxidation:** alkaline potassium permanganate on heating, or acidified potassium dichromate, turns ethanol into ethanoic acid: \\(\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{alkaline KMnO}_4 + \\text{heat}} \\text{CH}_3\\text{COOH}\\)\n" +
        "- **Combustion:** \\(\\text{C}_2\\text{H}_5\\text{OH} + 3\\text{O}_2 \\longrightarrow 2\\text{CO}_2 + 3\\text{H}_2\\text{O}\\)",
      table: {
        columns: ["Ethanol with", "Product", "Kind of reaction"],
        rows: [
          { cells: ["Sodium", "Sodium ethoxide and hydrogen", "Reaction with a metal"] },
          { cells: ["Hot concentrated H₂SO₄", "Ethene and water", "Dehydration"] },
          { cells: ["Alkaline KMnO₄ or acidified K₂Cr₂O₇", "Ethanoic acid", "Oxidation"] },
          { cells: ["Oxygen (burning)", "Carbon dioxide and water", "Combustion"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the product formed when ethanol is heated with alkaline potassium permanganate.", answer: "Ethanoic acid" },
        { prompt: "Write the balanced equation for the burning of ethanol in air.", answer: "\\(\\text{C}_2\\text{H}_5\\text{OH} + 3\\text{O}_2 \\longrightarrow 2\\text{CO}_2 + 3\\text{H}_2\\text{O}\\)" },
        { prompt: "Give two uses of ethanol.", answer: "As a solvent, and in medicines such as tincture iodine and cough syrups" },
      ],
      pyqExampleId: "fef077ac-657c-43a9-95f7-9f1fe92246fe",
      traps: [
        {
          title: "Sulphur in the product",
          body: "In dehydration the concentrated acid only REMOVES water. The products are ethene and water; no sulphur appears on the right side.",
        },
        {
          title: "An unbalanced sodium equation",
          body: "Two molecules of ethanol and two atoms of sodium give ONE molecule of hydrogen. Write the 2s, or the equation is not balanced.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtscc-ethanoic",
      name: "Ethanoic acid and its reactions",
      intuition:
        "Ethanoic acid is the sour taste in vinegar. It is a weak acid, but still an acid: it neutralises bases and fizzes with carbonates and hydrogencarbonates, giving off carbon dioxide.",
      definition:
        "- **Ethanoic acid**, CH₃COOH, is commonly called **acetic acid**. Its functional group is **-COOH** (carboxylic acid).\n" +
        "- A **5 to 8 percent** solution of it in water is **vinegar**, used as a preservative in pickles.\n" +
        "- Pure ethanoic acid melts at 290 K and often freezes in cold winters, hence the name **glacial acetic acid**.\n" +
        "- It is a **weak acid**: it ionises far less than hydrochloric acid.\n" +
        "- **With a base:** \\(\\text{CH}_3\\text{COOH} + \\text{NaOH} \\longrightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}\\) (sodium ethanoate and water).\n" +
        "- **With a carbonate:** \\(2\\text{CH}_3\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\longrightarrow 2\\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\)\n" +
        "- **With a hydrogencarbonate:** \\(\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\longrightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\)",
      table: {
        columns: ["Ethanoic acid with", "Products", "Sign you see"],
        rows: [
          { cells: ["Sodium hydroxide", "Sodium ethanoate and water", "No gas: neutralisation"] },
          { cells: ["Sodium carbonate", "Sodium ethanoate, water and carbon dioxide", "Fizzing"] },
          { cells: ["Sodium hydrogencarbonate", "Sodium ethanoate, water and carbon dioxide", "Fizzing"] },
          { cells: ["Ethanol, with an acid catalyst", "Ethyl ethanoate and water", "Sweet smell"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is pure ethanoic acid called glacial acetic acid?", answer: "It melts at 290 K, so it often freezes in cold winters" },
        { prompt: "Is ethanoic acid a strong acid or a weak acid?", answer: "A weak acid: it ionises far less than hydrochloric acid" },
        { prompt: "How do you show that the gas given off with a carbonate is carbon dioxide?", answer: "Pass it through lime water: the lime water turns milky" },
      ],
      pyqExampleId: "7f76c78d-d120-4f41-bbc1-2678e59cd910",
      traps: [
        {
          title: "Hydrogen gas from a carbonate",
          body: "Ethanoic acid with a carbonate or hydrogencarbonate gives CARBON DIOXIDE, not hydrogen. Hydrogen comes from ethanol with sodium.",
        },
        {
          title: "Sodium ethanoate written as CH₃CH₂ONa",
          body: "The salt of ethanoic acid is CH₃COONa (sodium ethanoate). CH₃CH₂ONa is sodium ethoxide, made from ethanol.",
        },
        {
          title: "Vinegar called concentrated acid",
          body: "Vinegar is only a 5 to 8 percent solution of ethanoic acid in water. Pure ethanoic acid is called glacial acetic acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtscc-ester",
      name: "Esterification and saponification",
      intuition:
        "Warm an acid with an alcohol and a fruity smell appears: an ester has formed. Boil that ester with an alkali and it splits back into the alcohol and a salt, which is how soap is made.",
      definition:
        "- **Esterification:** a carboxylic acid reacts with an alcohol in the presence of an **acid catalyst** to give an **ester** and water.\n" +
        "- \\(\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{acid}} \\text{CH}_3\\text{COOCH}_2\\text{CH}_3 + \\text{H}_2\\text{O}\\) (ethyl ethanoate).\n" +
        "- In the ester the acid part CH₃CO- joins the -OCH₂CH₃ part of the alcohol.\n" +
        "- Esters are usually **sweet-smelling**, used in **perfumes** and as **flavouring agents**.\n" +
        "- **Saponification:** an ester treated with sodium hydroxide gives back the alcohol and the sodium salt of the acid. It is so named because it is used to make soap: \\(\\text{CH}_3\\text{COOC}_2\\text{H}_5 \\xrightarrow{\\text{NaOH}} \\text{C}_2\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COONa}\\)",
      table: {
        columns: ["Reaction", "Reactants", "Products"],
        rows: [
          { cells: ["Esterification", "Carboxylic acid and alcohol, acid catalyst", "Ester and water"] },
          { cells: ["Saponification", "Ester and sodium hydroxide", "Alcohol and sodium salt of the acid"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the ester formed from ethanoic acid and methanol.", answer: "Methyl ethanoate, CH₃COOCH₃" },
        { prompt: "What are esters used for?", answer: "In perfumes and as flavouring agents" },
        { prompt: "Why is the reaction of an ester with sodium hydroxide called saponification?", answer: "Because it is used in making soap" },
      ],
      pyqExampleId: "fec058c1-4cdd-4f27-81dd-1350d8f45b02",
      traps: [
        {
          title: "An ether picked for the ester",
          body: "CH₃CH₂-O-CH₂CH₃ has no C=O: it is an ether. The ester from ethanoic acid and ethanol is CH₃COOCH₂CH₃, with the C=O next to the oxygen.",
        },
        {
          title: "No catalyst over the arrow",
          body: "Esterification needs an ACID catalyst (a few drops of concentrated sulphuric acid). Write it over the arrow.",
        },
      ],
    },
  ],
};
