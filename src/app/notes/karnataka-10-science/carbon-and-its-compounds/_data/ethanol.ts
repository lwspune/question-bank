import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CC_ETHANOL_NOTE: SubtopicNote = {
  subtopicName: "Ethanol and Ethanoic Acid",
  title: "Ethanol, Ethanoic Acid and Esters",
  oneLineDefinition:
    "Ethanol, C₂H₅OH, is a liquid alcohol that reacts with sodium, loses water to give ethene and is oxidised to ethanoic acid; ethanoic acid, CH₃COOH, is a weak acid that reacts with bases, carbonates and alcohols, the last giving sweet-smelling esters.",
  whyItMatters:
    "2 questions. In 2023 a longer question asked how ethanol is oxidised, together with the cleansing action of soap. A 2024 MCQ asked what kind of compound forms when a carboxylic acid reacts with an alcohol.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktscc-ethanol",
      name: "Properties and reactions of ethanol",
      intuition:
        "Ethanol is the alcohol in medicines and drinks. Learn it by its four reactions: what it does with sodium, with hot concentrated acid, with an oxidising agent and with fire.",
      definition:
        "- Ethanol is a **liquid** at room temperature, mixes with water **in all proportions**, and is a good solvent (tincture iodine, cough syrups, tonics).\n" +
        "- Large amounts slow the body's processes and depress the nervous system. **Methanol** is far worse: very small amounts can cause blindness and death.\n" +
        "- **Denatured alcohol:** industrial ethanol made unfit to drink by adding poisonous methanol, with a dye to colour it **blue**.\n" +
        "- Ethanol can be made by fermenting molasses from sugarcane, and is added to petrol as a cleaner fuel.",
      table: {
        columns: ["Ethanol reacts with", "Condition", "Products"],
        rows: [
          { cells: ["Sodium", "Room temperature", "Sodium ethoxide and hydrogen gas"] },
          { cells: ["Excess concentrated H₂SO₄", "Heated at 443 K", "Ethene and water (dehydration)"] },
          { cells: ["Alkaline KMnO₄ or acidified K₂Cr₂O₇", "Heat", "Ethanoic acid (oxidation)"] },
          { cells: ["Oxygen (burning)", "Ignited in air", "Carbon dioxide, water, heat and light"] },
        ],
      },
      practiceSet: [
        { prompt: "Which gas is given off when sodium is dropped into ethanol?", answer: "Hydrogen" },
        { prompt: "What does concentrated sulphuric acid do to ethanol at 443 K?", answer: "It removes water (dehydration) and gives ethene" },
        { prompt: "Why is a blue dye added to denatured alcohol?", answer: "So that it can be identified easily" },
      ],
      pyqExampleId: "e7daa9c2-2a68-42f0-9fd1-b92c2da83dbe",
      traps: [
        {
          title: "Sodium ethoxide called sodium ethanoate",
          body: "Sodium with ethanol gives sodium ethoxide, CH₃CH₂ONa. Sodium ethanoate, CH₃COONa, is the salt of ethanoic acid. The names look alike; the compounds are different.",
        },
        {
          title: "Concentrated H₂SO₄ called a catalyst in dehydration",
          body: "Here concentrated sulphuric acid acts as a dehydrating agent: it removes water from ethanol to give ethene.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktscc-ethanoic",
      name: "Ethanoic acid and esterification",
      intuition:
        "Ethanoic acid is the acid in vinegar. It behaves like a mild version of the acids in the lab, and it has one special trick: with an alcohol it makes a sweet-smelling ester.",
      definition:
        "- Ethanoic acid is also called **acetic acid**. A 5 to 8% solution in water is **vinegar**, used to preserve pickles.\n" +
        "- Pure ethanoic acid melts at 290 K, so it often freezes in winter: hence the name **glacial acetic acid**.\n" +
        "- It is a **weak acid**: unlike HCl, it is not completely ionised.\n" +
        "- **Esterification:** an acid and an alcohol, warmed with an acid catalyst, give an **ester** and water. Esters smell sweet and are used in perfumes and flavourings.\n" +
        "- **Saponification:** an ester treated with sodium hydroxide gives back the alcohol and the sodium salt of the acid. This is how soap is made.",
      table: {
        columns: ["Ethanoic acid reacts with", "Products", "Equation"],
        rows: [
          { cells: ["Ethanol (acid catalyst, warm)", "Ethyl ethanoate (an ester) and water", "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O"] },
          { cells: ["Sodium hydroxide", "Sodium ethanoate and water", "NaOH + CH₃COOH → CH₃COONa + H₂O"] },
          { cells: ["Sodium carbonate", "Sodium ethanoate, water and carbon dioxide", "2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂"] },
          { cells: ["Sodium hydrogencarbonate", "Sodium ethanoate, water and carbon dioxide", "CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂"] },
        ],
      },
      practiceSet: [
        { prompt: "What is vinegar?", answer: "A 5 to 8% solution of ethanoic acid in water" },
        { prompt: "Why is pure ethanoic acid called glacial acetic acid?", answer: "It melts at 290 K, so it freezes in cold winters" },
        { prompt: "Which gas turns lime water milky when ethanoic acid reacts with sodium hydrogencarbonate?", answer: "Carbon dioxide" },
      ],
      pyqExampleId: "33df81e4-1992-47f4-9c20-04132968bdc5",
      traps: [
        {
          title: "Esterification and saponification reversed",
          body: "Acid + alcohol gives an ester (esterification). Ester + sodium hydroxide gives back the alcohol and a sodium salt (saponification, used to make soap).",
        },
        {
          title: "Ethanoic acid called a strong acid",
          body: "Ethanoic acid turns blue litmus red, but universal indicator shows it is much weaker than dilute HCl, because it is only partly ionised.",
        },
      ],
    },
  ],
};
