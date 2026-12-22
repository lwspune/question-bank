import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CC_ETHANOL_NOTE: SubtopicNote = {
  subtopicName: "Ethanol and Ethanoic Acid",
  title: "Ethanol and Ethanoic Acid",
  oneLineDefinition:
    "Ethanol is a liquid alcohol that mixes with water, reacts with sodium and loses water to give ethene; denatured alcohol is ethanol made poisonous; ethanoic acid is the weak acid of vinegar that forms salts and esters.",
  whyItMatters:
    "5 questions, at least one every year from 2024. Denatured alcohol came in 2024 and again as a one-sentence answer in 2026, and the 2024 OR asked how alcohol is used as a fuel. In 2025 a two-mark question asked any two properties of ethanol, and its OR any two properties of ethanoic acid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtscc-ethanol-props",
      name: "Ethanol: properties and reactions",
      intuition:
        "Ethanol is the alcohol in tincture of iodine and cough syrups. Its -OH group is the busy part: sodium pushes hydrogen out of it, and hot concentrated sulphuric acid pulls a whole water molecule out of it.",
      definition:
        "- **Ethanol** (common name alcohol), C₂H₅OH, has the **-OH** group.\n" +
        "- **Physical:** a liquid at room temperature; soluble in water in all proportions; a good solvent, so it is used in medicines such as tincture iodine, cough syrups and tonics.\n" +
        "- **With sodium:** gives **sodium ethoxide** and **hydrogen** gas: \\(2\\text{Na} + 2\\text{CH}_3\\text{CH}_2\\text{OH} \\rightarrow 2\\text{CH}_3\\text{CH}_2\\text{O}^-\\text{Na}^+ + \\text{H}_2\\).\n" +
        "- **Dehydration:** heated at **443 K with excess concentrated sulphuric acid**, ethanol gives **ethene** and water. The acid is a dehydrating agent: \\(\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{hot conc. H}_2\\text{SO}_4} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}\\).\n" +
        "- **Oxidation:** alkaline potassium permanganate or acidified potassium dichromate changes it to ethanoic acid.\n" +
        "- **Combustion:** it burns in air to give carbon dioxide and water.",
      table: {
        columns: ["Treated with", "Products", "Kind of change"],
        rows: [
          { cells: ["Sodium metal", "Sodium ethoxide and hydrogen gas", "A metal frees hydrogen"] },
          { cells: ["Excess concentrated H₂SO₄ at 443 K", "Ethene and water", "Dehydration"] },
          { cells: ["Alkaline KMnO₄ or acidified K₂Cr₂O₇, warmed", "Ethanoic acid", "Oxidation"] },
          { cells: ["Oxygen (burning in air)", "Carbon dioxide and water", "Combustion"] },
        ],
      },
      practiceSet: [
        { prompt: "Which gas is given off when a small piece of sodium is dropped into ethanol?", answer: "Hydrogen" },
        { prompt: "What forms when ethanol is heated at 443 K with excess concentrated sulphuric acid?", answer: "Ethene and water" },
        { prompt: "Name two medicines in which ethanol is used as a solvent.", answer: "Tincture iodine and cough syrups (also tonics)" },
      ],
      pyqExampleId: "9c482c1d-c336-4eb5-ac74-ea68a4d66505",
      traps: [
        {
          title: "Ethoxide and ethanoate mixed up",
          body: "Sodium and ethanol give sodium ETHOXIDE. Sodium ETHANOATE is the salt of ethanoic acid, made from the acid and a base.",
        },
        {
          title: "Conditions left off the arrow",
          body: "Ethene forms only with EXCESS CONCENTRATED sulphuric acid at 443 K. Write both conditions over the arrow, or the equation is not complete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtscc-denatured",
      name: "Denatured alcohol and alcohol as a fuel",
      intuition:
        "Factories need large amounts of cheap ethanol as a solvent. To stop anyone drinking it, it is spoiled on purpose with a poison and dyed blue so it is easy to spot.",
      definition:
        "- **Denatured alcohol:** ethanol for industrial use is made **unfit for drinking** by adding poisonous substances like **methanol**. Dyes are also added to colour it **blue**, so it can be identified easily.\n" +
        "- **Why methanol is so dangerous:** even a very small amount can cause death. In the liver it is oxidised to methanal, which coagulates the protoplasm of cells. It also affects the optic nerve and causes blindness.\n" +
        "- **Alcohol as a fuel:** sugarcane juice gives molasses, which is fermented to give ethanol. Some countries add alcohol to petrol, because it is a **cleaner fuel**: in enough air it gives only carbon dioxide and water on burning.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["What is added", "A poisonous substance such as methanol, and a blue dye"] },
          { cells: ["Why it is done", "So that industrial ethanol is not misused for drinking"] },
          { cells: ["Why the dye", "To identify the alcohol easily"] },
          {
            cells: ["Alcohol as a fuel", "Ethanol from fermented molasses is added to petrol; it burns to only carbon dioxide and water in enough air"],
            noteAmber: "Board 2024 asked how alcohol is used as a fuel.",
            pyqExampleId: "53ff5819-cf6f-4989-8265-9d1ef2d5092f",
          },
        ],
      },
      practiceSet: [
        { prompt: "From which plant's juice is molasses made, and fermented to give ethanol?", answer: "Sugarcane" },
        { prompt: "Why is ethanol called a cleaner fuel than petrol alone?", answer: "In enough air it burns to give only carbon dioxide and water" },
        { prompt: "Which nerve does methanol damage, causing blindness?", answer: "The optic nerve" },
      ],
      pyqExampleId: "4398f324-8068-4f17-b424-82502885f76f",
      traps: [
        {
          title: "Denatured alcohol called pure ethanol",
          body: "Denatured alcohol is NOT pure. It is ethanol with a poison (methanol) and a blue dye added.",
        },
        {
          title: "No reason given",
          body: "A two-mark answer on denatured alcohol needs the WHY as well: it stops industrial ethanol being misused for drinking.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtscc-ethanoic",
      name: "Ethanoic acid and esters",
      intuition:
        "Ethanoic acid gives vinegar its sour taste. It is a weak acid, yet it still behaves like an acid: it turns blue litmus red, it reacts with bases, and it fizzes with carbonates. With an alcohol it makes a sweet-smelling ester.",
      definition:
        "- **Ethanoic acid** (acetic acid), CH₃COOH, is a **carboxylic acid** (group -COOH).\n" +
        "- A **5 to 8% solution** of it in water is **vinegar**, used as a preservative in pickles.\n" +
        "- Pure ethanoic acid melts at **290 K**, so it often freezes in winter in cold places. Hence the name **glacial acetic acid**.\n" +
        "- It is a **weak acid**: it ionises only partly, unlike hydrochloric acid.\n" +
        "- **Esterification:** with ethanol, in the presence of an acid catalyst, it gives a sweet-smelling **ester**: \\(\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{acid}} \\text{CH}_3\\text{COOCH}_2\\text{CH}_3 + \\text{H}_2\\text{O}\\). Esters are used in perfumes and flavours.\n" +
        "- **Saponification:** an ester heated with sodium hydroxide gives back the alcohol and the sodium salt of the acid. Soap is made this way.",
      table: {
        columns: ["Reacts with", "Products"],
        rows: [
          { cells: ["Sodium hydroxide (a base)", "Sodium ethanoate and water"] },
          { cells: ["Sodium carbonate", "Sodium ethanoate, water and carbon dioxide (2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂)"] },
          { cells: ["Sodium hydrogencarbonate", "Sodium ethanoate, water and carbon dioxide"] },
          { cells: ["Ethanol, with an acid catalyst", "Ethyl ethanoate (an ester) and water"] },
        ],
      },
      practiceSet: [
        { prompt: "Which gas fizzes out when ethanoic acid is poured on sodium hydrogencarbonate?", answer: "Carbon dioxide" },
        { prompt: "What is vinegar?", answer: "A 5 to 8% solution of ethanoic acid in water" },
        { prompt: "What are the products when ethyl ethanoate is heated with sodium hydroxide?", answer: "Ethanol and sodium ethanoate (saponification)" },
      ],
      pyqExampleId: "ffc49fcc-5686-46c5-ba22-557149cee018",
      traps: [
        {
          title: "Glacial read as ice-cold",
          body: "Glacial acetic acid is simply PURE ethanoic acid. It got the name because it freezes in cold winters.",
        },
        {
          title: "Salt and ester swapped",
          body: "With a base or a carbonate ethanoic acid gives a SALT (sodium ethanoate). With an alcohol it gives an ESTER. Read what the acid is reacting with.",
        },
      ],
    },
  ],
};
